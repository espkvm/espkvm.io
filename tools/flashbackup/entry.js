// esptool-js with two jobs of ours, both on the ESP32-P4 flasher stub (the ROM
// loader reads too slowly):
// - backupFlash copies the whole flash to a file before anything is written: the
//   only way back to a vendor's signed firmware (the JetKVM Mini's) is that image.
// - updateApp writes a new app to the spare slot and keeps everything else, like
//   the console's own update (ota.js has the layout logic).
import { ESPLoader, Transport } from "esptool-js";
import * as ota from "./ota.js";

export async function backupFlash(port, { log = () => {}, progress = () => {} } = {}) {
  const terminal = { clean() {}, writeLine: (s) => log(s), write: (s) => log(s) };
  const transport = new Transport(port, false);
  const loader = new ESPLoader({ transport, baudrate: 921600, terminal, debugLogging: false });
  try {
    await loader.main("default_reset");
    if (loader.secureDownloadMode) {
      throw new Error("this chip is in Secure Download Mode: Secure Boot is on, and it will not run unsigned firmware");
    }
    const mac = await loader.chip.readMac(loader);
    const id = await loader.readFlashId();
    const code = (id >>> 16) & 0xff;
    const size = code >= 0x12 && code <= 0x1a ? 2 ** code : 16 * 1024 * 1024;
    const chunk = 1024 * 1024;
    const out = new Uint8Array(size);
    for (let at = 0; at < size; at += chunk) {
      const part = await loader.readFlash(at, Math.min(chunk, size - at), (_p, got) => progress((at + got) / size));
      out.set(part, at);
    }
    progress(1);
    return { data: out, mac, size };
  } finally {
    try {
      await loader.after("hard_reset");
    } catch {}
    try {
      await transport.disconnect();
    } catch {}
  }
}


/** Why an app-only update was refused, for a person. A full install still works. */
export const UPDATE_REFUSED = {
  no_table: "the device has no partition table",
  unconfirmed: "the device has not finished its last update yet: let it start, sign in to the console, and keep or roll back that update first",
  no_otadata: "the device's partition table has no OTA data",
  one_slot: "the device's partition table has only one app slot",
  slot_gap: "the device's app slots are not numbered in order",
  not_espkvm: "ESP-KVM is not what the device is running now",
  bad_image: "the downloaded file is not an ESP32-P4 app",
  wrong_rev: "this image is not for this chip revision",
  too_big: "the new image does not fit the device's app slot",
};

class Refused extends Error {
  constructor(code) {
    super(UPDATE_REFUSED[code] || code);
    this.code = code;
  }
}

/**
 * Put a new ESP-KVM app into the device's spare slot and point the bootloader at
 * it, as the console's own update does: settings, the install id, the storage
 * area and the rescue image stay. The slot it ran from stays too, and the new app
 * boots on trial: if it never confirms itself, the bootloader goes back.
 * getApp({ major, minor }) returns the image for the chip revision it read, so a
 * page does not have to ask which one. Throws an Error with .code set when the
 * device cannot take an app-only update, and .stage on any failure: "check" and
 * "app" mean the device still starts what it ran before.
 */
export async function updateApp(port, getApp, { log = () => {}, progress = () => {} } = {}) {
  const terminal = { clean() {}, writeLine: (s) => log(s), write: (s) => log(s) };
  const transport = new Transport(port, false);
  const loader = new ESPLoader({ transport, baudrate: 921600, terminal, debugLogging: false });
  let stage = "check"; // check, app, boot, done
  try {
    await loader.main("default_reset");
    if (loader.secureDownloadMode) {
      throw new Error("this chip is in Secure Download Mode: Secure Boot is on, and it will not run unsigned firmware");
    }
    const chip = loader.chip;
    const word2 = await loader.readReg(chip.EFUSE_BLOCK1_ADDR + 8);
    const major = (((word2 >>> 23) & 1) << 2) | ((word2 >>> 4) & 3);
    const minor = word2 & 0x0f;
    const app = await getApp({ major, minor });
    const info = ota.appInfo(app);
    if (!info || info.chipId !== 0x12) throw new Refused("bad_image");
    if (!ota.revFits(info, major, minor)) throw new Refused("wrong_rev");

    const layout = ota.otaLayout(ota.parsePartitions(await loader.readFlash(ota.TABLE_OFFSET, ota.TABLE_SIZE)));
    if (layout.error) throw new Refused(layout.error);
    const { otadata, slots } = layout;
    const entries = ota.parseOtadata(await loader.readFlash(otadata.offset, 2 * ota.SECTOR));
    const plan = ota.planUpdate(entries, slots.length);
    if (plan.unconfirmed) throw new Refused("unconfirmed");
    const running = slots[plan.running];
    const target = slots[plan.target];
    // The slot it boots from now must hold ESP-KVM: it is the way back if this fails.
    const now = ota.appInfo(await loader.readFlash(running.offset, 0x100));
    if (!now || now.project !== info.project) throw new Refused("not_espkvm");
    if (app.length > target.size) throw new Refused("too_big");
    log(`running ${now.version} from ${running.label}, writing ${info.version} to ${target.label}`);

    stage = "app";
    await loader.writeFlash({
      fileArray: [{ data: app, address: target.offset }],
      flashMode: "keep",
      flashFreq: "keep",
      flashSize: "keep",
      eraseAll: false,
      compress: true,
      reportProgress: (_i, written, total) => progress((0.95 * written) / total),
      calculateMD5Hash: ota.md5Hex,
    });
    // Only once the app is written and checked does the bootloader hear of it.
    const at = otadata.offset + plan.sector * ota.SECTOR;
    const sector = ota.otadataSector(plan.seq);
    stage = "boot";
    await loader.writeFlash({
      fileArray: [{ data: sector, address: at }],
      flashMode: "keep",
      flashFreq: "keep",
      flashSize: "keep",
      eraseAll: false,
      compress: false,
    });
    const back = await loader.readFlash(at, 32);
    if (back.some((b, i) => b !== sector[i])) throw new Error("the boot record did not read back as written");
    progress(1);
    stage = "done";
    return { from: now.version, to: info.version, slot: target.label };
  } catch (e) {
    if (e && typeof e === "object") e.stage = stage;
    throw e;
  } finally {
    // A refusal leaves the device as it was; restart it either way.
    try {
      await loader.after("hard_reset");
    } catch {}
    try {
      await transport.disconnect();
    } catch {}
    if (stage === "check" || stage === "app") log("the device still starts what it ran before");
  }
}
