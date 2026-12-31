// The flash layout ESP-IDF leaves on a device, read and written the way its own
// OTA code does it (app_update/esp_ota_ops.c, bootloader_support), so the page
// can put a new app into the spare slot and keep everything else. No I/O here:
// the flasher reads and writes the bytes, these functions only decide.

export const TABLE_OFFSET = 0x8000;
export const TABLE_SIZE = 0xc00;
export const SECTOR = 0x1000;

const TYPE_APP = 0x00;
const TYPE_DATA = 0x01;
const SUB_OTA_DATA = 0x00;
const SUB_OTA_0 = 0x10;
const SUB_OTA_15 = 0x1f;

export const IMG_NEW = 0x0;
const IMG_INVALID = 0x3;
const IMG_ABORTED = 0x4;
const NO_SEQ = 0xffffffff;

const u32 = (b, at) => (b[at] | (b[at + 1] << 8) | (b[at + 2] << 16) | (b[at + 3] << 24)) >>> 0;
const u16 = (b, at) => b[at] | (b[at + 1] << 8);
const cstr = (b, at, len) => {
  let end = at;
  while (end < at + len && b[end]) end++;
  return String.fromCharCode(...b.subarray(at, end));
};

/** The partition table at 0x8000: 32-byte entries until the MD5 line or blank flash. */
export function parsePartitions(buf) {
  const out = [];
  for (let at = 0; at + 32 <= buf.length; at += 32) {
    const magic = u16(buf, at);
    if (magic !== 0x50aa) break; // 0xEBEB is the MD5 line, 0xFFFF is the end
    out.push({
      type: buf[at + 2],
      subtype: buf[at + 3],
      offset: u32(buf, at + 4),
      size: u32(buf, at + 8),
      label: cstr(buf, at + 12, 16),
    });
  }
  return out;
}

/** The parts of a table an app-only update needs, or a reason it cannot be done. */
export function otaLayout(parts) {
  const otadata = parts.find((p) => p.type === TYPE_DATA && p.subtype === SUB_OTA_DATA);
  const slots = parts
    .filter((p) => p.type === TYPE_APP && p.subtype >= SUB_OTA_0 && p.subtype <= SUB_OTA_15)
    .sort((a, b) => a.subtype - b.subtype);
  if (!parts.length) return { error: "no_table" };
  if (!otadata || otadata.size < 2 * SECTOR) return { error: "no_otadata" };
  if (slots.length < 2) return { error: "one_slot" };
  // ESP-IDF numbers slots by subtype with no gaps; a gap would break seq % count.
  if (slots.some((s, i) => s.subtype !== SUB_OTA_0 + i)) return { error: "slot_gap" };
  return { otadata, slots };
}

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

/** esp_rom_crc32_le(UINT32_MAX, &seq, 4), which is what an otadata entry carries. */
export function seqCrc(seq) {
  let c = 0; // the ROM inverts its UINT32_MAX seed to 0
  for (let i = 0; i < 4; i++) c = CRC_TABLE[(c ^ ((seq >>> (8 * i)) & 0xff)) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

/** The two esp_ota_select_entry_t copies, one per sector of otadata. */
export function parseOtadata(buf) {
  return [0, SECTOR].map((at) => {
    const seq = u32(buf, at);
    const state = u32(buf, at + 24);
    const crc = u32(buf, at + 28);
    const invalid = seq === NO_SEQ || state === IMG_INVALID || state === IMG_ABORTED;
    return { seq, state, crc, valid: !invalid && crc === seqCrc(seq) };
  });
}

/** bootloader_common_get_active_otadata: the higher valid seq wins; -1 if none. */
export function activeEntry(entries) {
  const [a, b] = entries;
  if (a.valid && b.valid) return a.seq >= b.seq ? 0 : 1;
  if (a.valid) return 0;
  if (b.valid) return 1;
  return -1;
}

/**
 * Where the update goes: the slot the bootloader picks now stays as the way back,
 * the next one gets the new app, and one otadata sector gets the entry that points
 * at it, as esp_rewrite_ota_data() would write it.
 */
export function planUpdate(entries, slotCount) {
  const active = activeEntry(entries);
  // With no valid entry and no factory app the bootloader starts ota_0.
  // The bootloader does this in uint32: seq 0 wraps to the last slot.
  const running = active < 0 ? 0 : ((entries[active].seq - 1) >>> 0) % slotCount;
  const target = (running + 1) % slotCount;
  let seq, sector;
  if (active < 0) {
    seq = target + 1;
    sector = 0;
  } else {
    const base = (target + 1) % slotCount;
    let i = 0;
    while (entries[active].seq > base + i * slotCount) i++;
    seq = base + i * slotCount;
    sector = active ^ 1;
  }
  // NEW (0) or PENDING_VERIFY (1): the running app has not confirmed itself yet.
  // Writing over the other slot now would destroy the last app known to work,
  // and esp_ota_begin() refuses it too.
  const unconfirmed = active >= 0 && (entries[active].state === 0 || entries[active].state === 1);
  return { running, target, seq, sector, unconfirmed };
}

/** One otadata sector: the entry, then erased flash. State NEW arms the rollback. */
export function otadataSector(seq, state = IMG_NEW) {
  const b = new Uint8Array(SECTOR).fill(0xff);
  const put = (at, v) => {
    b[at] = v & 0xff;
    b[at + 1] = (v >>> 8) & 0xff;
    b[at + 2] = (v >>> 16) & 0xff;
    b[at + 3] = (v >>> 24) & 0xff;
  };
  put(0, seq);
  put(24, state);
  put(28, seqCrc(seq));
  return b;
}

/**
 * What an app image says about itself: esp_image_header_t, then the first
 * segment's esp_app_desc_t. Null if it is not an ESP-IDF app.
 */
export function appInfo(buf) {
  if (buf.length < 0x70 || buf[0] !== 0xe9) return null;
  if (u32(buf, 0x20) !== 0xabcd5432) return null;
  return {
    chipId: u16(buf, 12),
    minRev: u16(buf, 15),
    maxRev: u16(buf, 17),
    version: cstr(buf, 0x30, 32),
    project: cstr(buf, 0x50, 32),
  };
}

/** The bootloader's own check: min <= rev <= max, revisions as major*100 + minor. */
export function revFits(info, major, minor) {
  const rev = major * 100 + minor;
  return rev >= info.minRev && rev <= info.maxRev;
}

/** MD5 as hex, to compare with what the flasher stub computes over the written range. */
export function md5Hex(data) {
  const K = new Uint32Array(64);
  for (let i = 0; i < 64; i++) K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 2 ** 32) >>> 0;
  const S = [7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21];
  const len = data.length;
  const total = ((len + 8) >>> 6) * 64 + 64;
  const m = new Uint8Array(total);
  m.set(data);
  m[len] = 0x80;
  const bits = len * 8;
  const dv = new DataView(m.buffer);
  dv.setUint32(total - 8, bits >>> 0, true);
  dv.setUint32(total - 4, Math.floor(bits / 2 ** 32), true);
  let a0 = 0x67452301, b0 = 0xefcdab89, c0 = 0x98badcfe, d0 = 0x10325476;
  const w = new Uint32Array(16);
  for (let off = 0; off < total; off += 64) {
    for (let i = 0; i < 16; i++) w[i] = dv.getUint32(off + i * 4, true);
    let a = a0, b = b0, c = c0, d = d0;
    for (let i = 0; i < 64; i++) {
      let f, g;
      if (i < 16) { f = (b & c) | (~b & d); g = i; }
      else if (i < 32) { f = (d & b) | (~d & c); g = (5 * i + 1) & 15; }
      else if (i < 48) { f = b ^ c ^ d; g = (3 * i + 5) & 15; }
      else { f = c ^ (b | ~d); g = (7 * i) & 15; }
      const s = S[(i >>> 4) * 4 + (i & 3)];
      const x = (a + f + K[i] + w[g]) >>> 0;
      a = d;
      d = c;
      c = b;
      b = (b + ((x << s) | (x >>> (32 - s)))) >>> 0;
    }
    a0 = (a0 + a) >>> 0;
    b0 = (b0 + b) >>> 0;
    c0 = (c0 + c) >>> 0;
    d0 = (d0 + d) >>> 0;
  }
  return [a0, b0, c0, d0]
    .map((v) => [0, 8, 16, 24].map((s) => ((v >>> s) & 0xff).toString(16).padStart(2, "0")).join(""))
    .join("");
}
