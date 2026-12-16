---
title: M5Stack Unit PoE-P4
family: M5Stack
kind: device
status: tested
order: 70
role: The smallest complete one
summary: A matchbox-sized unit with PoE and M5Stack's own HDMI capture. 2 cables carry power, network and video.
flasher: m5-poe-p4
capture: m5-addon-display-in
spec.Chip: ESP32-P4, rev 1.x
spec.Memory: 32 MB PSRAM, 16 MB flash
spec.Size: 64 x 24 x 20 mm, in its case
spec.Network: 100M Ethernet, 802.3at PoE
spec.To the target: USB-C, the one M5Stack labels Host
spec.Capture connector: 24-pin flat cable to the Add-on Display In
spec.microSD: yes, on the capture module the board needs anyway
spec.Measured: 720p: MJPEG 21-23 fps, H.264 17 fps; about 185 ms from mouse to picture
link.M5Stack documentation: https://docs.m5stack.com/en/unit/Unit_PoE-P4
photo: board.webp
photo_style: product
---

This board does not use a C790 on a camera ribbon. Its capture is M5Stack's own [Add-on Display In](/boards/m5-addon-display-in/), which plugs onto a 24-pin flat cable and has a microSD slot. It has the same IP101 Ethernet on the same pins as the P4-ETH, and 802.3at PoE.

## Measured

I measured this with one viewer and a screen playing video on 2026-09-23 (the 1080p rows on 2026-10-08, after the frame gate):

| Codec | Mode | fps | Bitrate |
|---|---|---|---|
| MJPEG | 1080p | 11 | 17-18 Mbit/s |
| MJPEG | 720p | 21-23 | 21-23 Mbit/s |
| H.264 | 1080p | 7 | 0.5-1.2 Mbit/s |
| H.264 | 720p | 17 | 1-1.8 Mbit/s |

The delay from the pointer moving on the target to the browser showing it, at 720p over H.264, is about 185 ms (2026-10-10, 0.62.0).

**Use 720p with this board.** The firmware has to reorder the bytes from its bridge, which costs 4 times less at 720p. Over a network, H.264 at 720p gives 17 fps at a fifteenth of MJPEG's bandwidth. Pick 720p in the target's own display settings, because the bridge holds its own EDID and ESP-KVM cannot offer fewer modes. The console suggests 720p, or MJPEG, when it sees H.264 above 720p on this board.

If you need 1080p, set it to **30 Hz and avoid 60**. The bridge writes every frame it receives into memory, whether or not it gets encoded, and at 60 Hz that alone takes most of the memory's bandwidth. Since 0.62.0 the firmware lets through only the frames it can use, so the gap is small now: H.264 at 1080p gives 7 fps at 60 Hz and 8 at 30 Hz.

## Good to know

- The picture comes out a little flat, because the PC sends limited-range RGB to what it thinks is a TV. Setting the graphics driver's HDMI output range to **Full** fixes half of it. The other half is the bridge's own conversion.
- The microSD slot on the add-on writes at 40 MHz, so recording, screenshots and the dashcam all work.
- The bridge cannot tell whether the source is switched on, so after a long "No signal" the console offers a Reconnect HDMI button with a countdown.

The rev 3.x version, the [PoE-P4X](/boards/m5-poe-p4x/), runs the same firmware but has its own image.
