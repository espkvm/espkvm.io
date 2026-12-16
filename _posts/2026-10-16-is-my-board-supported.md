---
title: Is my ESP32-P4 board supported?
description: One page with every ESP32-P4 board I have looked at for ESP-KVM. It says which ones run it, which might and which cannot, with the reason for each.
tags: hardware
date: 2026-10-16 18:00
image: /assets/blog/is-my-board-supported/hero.webp
image_link: /boards/all/
image_alt: Part of the table on /boards/all/ - supported boards, candidates, maybes and 2 Olimex boards that cannot work, with a column per need.
---

I often get the question "I have this P4 board, will ESP-KVM run on it?" The answer used to be spread over the catalog, a table in the porting guide and old issue threads. Now it is on [one page](/boards/all/) with 37 boards and a verdict for each.

A board needs 4 things, and the table has a column for each:

- 32 MB of PSRAM. Capture, the encoder and TLS do not fit in 16.
- A camera connector that fits the capture board's Raspberry Pi ribbon. The connector alone is not enough: some boards have their own camera on it, and some use a pinout nobody has published.
- The P4's high-speed USB on a connector where it can act as a device. The computer sees the keyboard and mouse on that port.
- A network: Ethernet, or an ESP32-C6, C5 or C61 for Wi-Fi.

Green means the board has it, orange means it does not, and no colour means nobody knows yet.

Some of the boards marked "no" look fine on paper. The Olimex ESP32-P4-PC has the memory, the Ethernet and a Pi camera connector, but it also has a USB hub on the high-speed port, so it can only ever be a host. The LILYGO T-Halow P4 has 8 MB of PSRAM and brings USB out only on an M.2 edge.

The most promising new board is the Wireless-Tag WT32P4C5-43S, out this month. Its published schematic has everything except which pins drive the camera's I2C. If you have one, the page has a button to tell me how it went.

A second table at the bottom is for [ESP-KVM terminal](/terminal/). It lists boards with a screen that could show a KVM's picture. Today that is the Tab5, and the next candidate is the Function EV with its 7" screen.

The [catalog](/boards/) now also rates each supported board for use as a KVM, out of 5, and lists the best ones first.

If your board is not on the page, [open an issue](https://github.com/espkvm/espkvm/issues/new) with a link to its schematic and I will add it.
