---
title: 0.56.0 - two dual-band boards, and the right image for every chip
description: The Function EV and the WIFI6 now come with an ESP32-C5 for 5 GHz Wi-Fi. Older Function EV units and newer ESP32-P4-Modules get the image their chip needs, and the flasher tells you how to read the chip.
tags: hardware, update
date: 2026-09-29 12:00
---

## Two boards with a C5

Espressif and Waveshare have each made a new version of a board that ESP-KVM already runs on. The new boards have a dual-band ESP32-C5 in place of the C6, so they can join a 5 GHz network. They are the ESP32-P4X-C5-Function-EV-Board and the ESP32-P4-WIFI6-DB. In both the C5 sits on the pins the C6 used, so each image is the old board's with the co-processor swapped. ~~Neither has been run on hardware yet.~~ The WIFI6-DB is [tested](/blog/the-p4-wifi6-db-is-tested/) now.

## The right image for the chip

The ESP32-P4 comes in 2 revisions, and an image for one does not start on the other. 2 boards had an image for only one revision, and people were getting boards with the other:

- Function EV boards with a rev 1.x chip now have their own image. The one I brought up is rev 3.2. The v1.4 and v1.5 printed on these boards are board versions and do not tell you the chip revision.
- Waveshare's shop lists the ESP32-P4-Module with the rev 3.x chip now, so the Module-DEV-KIT gets a rev 3.x image.

To tell which chip you have, read the marking on it. The part number ends in X on rev 3.x (ESP32-P4NRW32X). For the exact revision, look at the second character of the manufacturing code: E is 1.3, and F, G and H are 3.0, 3.1 and 3.2. The flasher now says this above the revision buttons.

## Also

- @brooklyn5w4g confirmed the WIFI6-DEV-KIT on hardware: a v1.2 board, rev 3.1, H.264 at about 23 fps. Its USB jumper labels changed between board versions. On v1.2 the port for the computer you control is HOST.
- The flasher installs any version from a file. Pick a release's -merged.bin, and the flasher checks the file before writing it.
- "Install any release" on the NANO-WIFI6-DB asked for a file the releases do not have. Fixed.

[Release notes on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.56.0)
