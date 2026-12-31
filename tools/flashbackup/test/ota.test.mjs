// node --test tools/flashbackup/test/ota.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import * as ota from "../ota.js";

const table = new Uint8Array(readFileSync(new URL("partition-table-32mb.bin", import.meta.url)));

test("reads the ESP-KVM partition table", () => {
  const parts = ota.parsePartitions(table);
  assert.deepEqual(parts.map((p) => p.label), ["nvs", "otadata", "phy_init", "coredump", "ota_0", "ota_1", "storage", "rescue"]);
  const l = ota.otaLayout(parts);
  assert.equal(l.otadata.offset, 0xf000);
  assert.deepEqual(l.slots.map((s) => [s.offset, s.size]), [[0x20000, 0x400000], [0x420000, 0x400000]]);
});

test("refuses tables an app-only update cannot use", () => {
  assert.equal(ota.otaLayout([]).error, "no_table");
  assert.equal(ota.otaLayout(ota.parsePartitions(new Uint8Array(64).fill(0xff))).error, "no_table");
  const one = ota.parsePartitions(table).filter((p) => p.label !== "ota_1");
  assert.equal(ota.otaLayout(one).error, "one_slot");
  const noData = ota.parsePartitions(table).filter((p) => p.label !== "otadata");
  assert.equal(ota.otaLayout(noData).error, "no_otadata");
});

test("otadata CRC matches entries written by ESP-IDF", () => {
  // From an otadata dump: seq 1 and seq 2, both VALID.
  assert.equal(ota.seqCrc(1), 0x4743989a);
  assert.equal(ota.seqCrc(2), 0x55f63774);
});

const sectors = (...secs) => {
  const b = new Uint8Array(2 * ota.SECTOR).fill(0xff);
  secs.forEach((s, i) => s && b.set(s.subarray(0, 32), i * ota.SECTOR));
  return b;
};

test("blank otadata: ota_0 runs, the update goes to ota_1", () => {
  const e = ota.parseOtadata(sectors());
  assert.equal(ota.activeEntry(e), -1);
  assert.deepEqual(ota.planUpdate(e, 2), { running: 0, target: 1, seq: 2, sector: 0, unconfirmed: false });
});

test("running ota_1 (seq 2): update to ota_0 with seq 3 in the other sector", () => {
  const e = ota.parseOtadata(sectors(ota.otadataSector(1, 2), ota.otadataSector(2, 2)));
  assert.equal(ota.activeEntry(e), 1);
  assert.deepEqual(ota.planUpdate(e, 2), { running: 1, target: 0, seq: 3, sector: 0, unconfirmed: false });
});

test("running ota_0 (seq 5 in sector 0): update to ota_1 with seq 6 in sector 1", () => {
  const e = ota.parseOtadata(sectors(ota.otadataSector(5, 2), ota.otadataSector(4, 2)));
  assert.deepEqual(ota.planUpdate(e, 2), { running: 0, target: 1, seq: 6, sector: 1, unconfirmed: false });
});

test("an aborted or bad-CRC entry does not count", () => {
  const bad = ota.otadataSector(7, 2);
  bad[28] ^= 1;
  let e = ota.parseOtadata(sectors(ota.otadataSector(3, 2), bad));
  assert.equal(ota.activeEntry(e), 0);
  e = ota.parseOtadata(sectors(ota.otadataSector(3, 2), ota.otadataSector(4, 4)));
  assert.deepEqual(ota.planUpdate(e, 2), { running: 0, target: 1, seq: 4, sector: 1, unconfirmed: false });
});

test("the written entry is what the bootloader then selects", () => {
  const e = ota.parseOtadata(sectors(ota.otadataSector(1, 2), ota.otadataSector(2, 2)));
  const p = ota.planUpdate(e, 2);
  const after = sectors(...[0, 1].map((i) => (i === p.sector ? ota.otadataSector(p.seq) : ota.otadataSector(i + 1, 2))));
  const e2 = ota.parseOtadata(after);
  const act = ota.activeEntry(e2);
  assert.equal((e2[act].seq - 1) % 2, p.target);
  assert.equal(e2[act].state, ota.IMG_NEW);
});

test("app info and the revision fence", () => {
  const b = new Uint8Array(0x100);
  b[0] = 0xe9;
  b.set([0x12, 0x00], 12);
  b.set([100, 0, 199, 0], 15);
  b.set([0x32, 0x54, 0xcd, 0xab], 0x20);
  b.set(new TextEncoder().encode("v.1.0.0"), 0x30);
  b.set(new TextEncoder().encode("espkvm"), 0x50);
  const i = ota.appInfo(b);
  assert.deepEqual(i, { chipId: 0x12, minRev: 100, maxRev: 199, version: "v.1.0.0", project: "espkvm" });
  assert.ok(ota.revFits(i, 1, 3));
  assert.ok(!ota.revFits(i, 3, 1));
  assert.equal(ota.appInfo(new Uint8Array(0x100)), null);
});

test("md5 matches node's", () => {
  for (const n of [0, 1, 55, 56, 63, 64, 65, 1000, 70000]) {
    const d = new Uint8Array(n).map((_, i) => (i * 31 + 7) & 0xff);
    assert.equal(ota.md5Hex(d), createHash("md5").update(d).digest("hex"), "len " + n);
  }
});

test("the running app has not confirmed itself: the update waits, the last good app stays", () => {
  for (const state of [0, 1]) {
    const e = ota.parseOtadata(sectors(ota.otadataSector(1, 2), ota.otadataSector(2, state)));
    assert.equal(ota.planUpdate(e, 2).unconfirmed, true);
  }
  const done = ota.parseOtadata(sectors(ota.otadataSector(1, 2), ota.otadataSector(2, 0xffffffff)));
  assert.equal(ota.planUpdate(done, 2).unconfirmed, false);
});

test("seq 0 wraps like uint32 in the bootloader", () => {
  const e = ota.parseOtadata(sectors(ota.otadataSector(0, 2)));
  assert.equal(ota.planUpdate(e, 2).running, 1);
});
