---
title: 0.64.0 - an original Xbox pad
description: The device can now act as an original Xbox controller (XID). The protocol comes from ZacharyLeahan's fork, and he tried it on a real Xbox.
tags: input, hardware
date: 2026-10-12 21:00
image: /assets/blog/0-64-0-an-original-xbox-pad/hero.webp
---

Set Settings -> Input -> Gamepad to `xbox` and the device becomes an original Xbox controller. The Xbox sees an XID pad, the same kind of device as the Controller S. You play from the gamepad panel in the browser, with a pad connected to your own computer or with the buttons on the screen.

The original Xbox does not use plain HID. Its controller has its own USB class, XID, with a fixed report of buttons, analog face buttons and 2 sticks. [ZacharyLeahan](https://github.com/ZacharyLeahan/espkvm) wrote it in his fork and tried it on a real Xbox. I took it into the main firmware next to the HORI pad for the Switch and the Xbox 360 mode.

A few details:

- White and Black are on LB and RB.
- The console's controller port is not a USB socket, so you need an adapter cable to USB.
- The pad is alone on the USB port while this mode is on, as with the other console modes, so the keyboard and mouse are off.
- I have not tried this build on an Xbox myself yet.

## Also in 0.64.0

- On TC358743 boards, a stuck I2C read no longer leaves "No signal" until a restart. Reads give up after 200 ms.
- The device now refuses a source that is already above 1080p at power-on. Before, it only refused one that went above 1080p later. This is also from Zach's fork.
- The Waveshare ESP32-P4-NANO-WIFI6-DB is a tested board.

[Release 0.64.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.64.0)
