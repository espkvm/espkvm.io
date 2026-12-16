---
title: Two more boards, and a watchdog for a picture that breaks into blocks
description: 0.46.0 adds the Waveshare ESP32-P4-NANO-WIFI6-DB and the VIEWE ESP32-P4-Pi. It also adds a guard for a fault where the picture on a still screen goes blocky and recovers by itself.
tags: hardware, video
date: 2026-09-11
image: /assets/blog/0-46-0-two-more-boards/boards-two.webp
image_alt: The 2 boards added in 0.46.0 - the Waveshare ESP32-P4-NANO-WIFI6-DB and the VIEWE ESP32-P4-Pi.
---

This release has images for 2 more boards, and a guard against a fault that has been bothering me for weeks. The guard turned out to be the wrong answer, and the next post explains why. This post describes what shipped.

## Waveshare ESP32-P4-NANO-WIFI6-DB

This is the NANO with a dual-band **ESP32-C5** in place of the C6, on an external antenna. It is the first supported board that can join a 5 GHz network.

Everything the KVM uses is laid out as on the rest of the family: Ethernet on the same pins, microSD on the same six with the power gate on GPIO 45, capture I2C on 7 and 8. The camera connector is the 15-pin Raspberry Pi one, so a C790 ribbon fits with no adapter.

2 things are specific to it. The board carries an ESP32-P4NRW32**X**, which is rev 3.x silicon, so it gets one image and no pre-3.0 twin. And because the co-processor is a C5 it needs a different esp-hosted profile, though the SDIO pins are the ones every other board here uses.

## VIEWE ESP32-P4-Pi

This is a Raspberry-Pi-shaped carrier for VIEWE's own P4 module: 32 MB PSRAM, 16 MB flash, an ESP32-C6, IP101 Ethernet, microSD, and the 15-pin camera connector again.

VIEWE publish the schematics of both the carrier and the module, which is rare. So this is the first board here where I could read even the WiFi co-processor's SDIO wiring. On the others I inferred it from which pins the module does not bring out. Every pin it uses turns out to be a firmware default already.

It has 3 USB ports, and only one of them goes to the computer you control. One Type-C is a CH340C for power, flashing and the log. The other Type-C is the OTG-HS that goes to the computer, so that lead is C-to-A. The Type-A socket is a full-speed host port the KVM does not use.

In the schematic its 40-pin header is identical to the Waveshare PoE board's, pin for pin. That makes 3 boards with one layout. Keep that in mind before you wire anything to a fourth.

~~Neither board has been run on hardware.~~ The NANO-WIFI6-DB has, since [0.64.0](/blog/0-64-0-an-original-xbox-pad/). I built both from vendor schematics. The images build and CI publishes them, and I claim no more than that. If you have one, flash it and tell me what happened.

## The picture that breaks into blocks

On a still screen, after a while, the picture would go blocky and stay that way for 10 or 20 minutes, then come back on its own with nothing touched.

I measured the same unchanged screen encoded to 6.7 KB keyframes where a minute earlier it had been 148 KB. The stream was using 11 kbit/s of the 4000 it was allowed, so it was not short of bandwidth, and raising the budget to 12 Mbit/s changed neither the bitrate nor the picture. I tried the bitrate, a longer GOP and a flood of keyframe requests, and nothing I could set on a running encoder helped. Building a new encoder cleared it every time.

So 0.46.0 watches its own keyframes. 3 in a row at a fraction of their usual size mean the encoder is stuck, and the device rebuilds it. That costs one lost frame, at most once every 2 minutes. There is a switch for it in Settings under Video. I also lowered the limit on the coarsest quantiser the encoder may use, so the picture cannot get as ugly before the rebuild.

This fixes the symptom, because I could not find the cause. The next post has the cause.

## Also in this one

A tab left in the background came back in blocks. Chrome throttles a hidden tab, the decoder falls behind, and the console was dropping delta frames to catch up. That breaks the chain of frames that refer to each other, and the device cannot see it happen because it did send those frames. The console now stops decoding while the tab is hidden and asks for a keyframe when you come back to it. It does the same whenever it has to drop a frame.
