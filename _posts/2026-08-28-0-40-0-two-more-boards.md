---
title: 0.40.0 - two more boards, one with no wire at all
description: A dev kit with both Ethernet and WiFi, and a board you can reach only over WiFi. The second one was contributed by somebody who owns it.
tags: hardware, network, input
date: 2026-08-28
image:
---

![The Waveshare ESP32-P4-WIFI6-DEV-KIT. Ethernet on a PoE-capable magjack and an ESP32-C6 for WiFi 6, on one board.](/assets/blog/0-40-0-two-more-boards/board-wifi6-devkit.webp)

The Waveshare ESP32-P4-WIFI6-DEV-KIT became a build target in 0.39.0. It has both 100M Ethernet on a PoE-capable magjack and an ESP32-C6 for WiFi 6. Its pins are ones other supported boards already use, so its settings overlay declares almost nothing. I configured it from the published schematic. ~~Nobody has run this firmware on one yet.~~ Since [0.56.0](/blog/0-56-0-two-dual-band-boards-and-the-right-image-for-every-chip/) it is confirmed on hardware. Check one thing before wiring: a jumper switches the USB OTG port between HOST and DEVICE, and the KVM needs DEVICE. The labels changed between board versions: on v1.2 the target's port is HOST.

I looked at 2 boards in the same family and left them out. The ESP32-P4-Pico and the ESP32-P4-Core-DEV-KIT have neither Ethernet nor a WiFi co-processor, so there is no way to reach them.

![The Waveshare ESP32-P4-WIFI6. It is like the PoE board without the wired port, so WiFi is the only way in.](/assets/blog/0-40-0-two-more-boards/board-wifi6.webp)

0.40.0 added the Waveshare ESP32-P4-WIFI6, contributed by [@nwomn](https://github.com/nwomn), who has one. It is the first supported board with no wired port at all. Capture through the C790 and the USB keyboard and mouse are confirmed on hardware, and the pin reservations were checked against the real board. Its WiFi did not hold at first. The next post says what was wrong with it.

He also fixed dragging. The firmware merged pointer reports into the latest position, which is right while no button is down and wrong while one is. The computer saw a drag as a press and a release with nothing in between, so drawing and drag-and-drop lost everything in the middle. A drag now keeps its path.

[Release v.0.40.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.40.0)
