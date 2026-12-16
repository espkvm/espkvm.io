---
title: 0.33.0 - rev 3.x images for the NANO and the Guition
description: The same board can arrive with either family of chip, and the wrong image refuses to flash. Both boards now have images for both.
tags: hardware, update
date: 2026-08-24
image:
---

![The Waveshare ESP32-P4-NANO. The same product code ships with either family of ESP32-P4 silicon, and the boot log is the only way to tell.](/assets/blog/0-33-0-rev3-images-for-two-more-boards/board-nano.webp)

A NANO bought in August came up as chip revision v3.1, and the flashing tool refused every release there was. The board was fine. The image was built for the other silicon family, and images for one family are made to refuse the other.

Both boards now have a `-rev3` image beside the plain one. Each has its own update address, so a device is never offered the other family's build. The browser flasher offers the choice, and [docs/FLASHING.md](https://github.com/espkvm/espkvm/blob/main/docs/FLASHING.md) says how to ask a board which chip it has.

![The Guition ESP32-P4-M3-Dev, the other board that now publishes both images. The KVM does not use its 4.3-inch display. It uses the Ethernet and the ESP32-C6, and the chip revision decides which image you need.](/assets/blog/0-33-0-rev3-images-for-two-more-boards/board-guition.webp)

[@levrskn](https://github.com/levrskn) reported it in [#24](https://github.com/orgs/espkvm/issues/24).

[Release v.0.33.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.33.0)
