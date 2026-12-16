---
title: 0.26.0 - one cable in a rack, and images for the other chip
description: A build for the Waveshare PoE board, so a KVM in a rack needs one cable, plus images for rev 3.x silicon beside the existing ones.
tags: hardware
date: 2026-08-19
image: /assets/blog/0-26-0-poe-and-the-other-silicon/board-poe.webp
---

**PoE.** The Waveshare ESP32-P4-WIFI6-POE-ETH is the first supported board that takes power over Ethernet, so a KVM in a rack needs 1 cable instead of 2. Its Ethernet, microSD, WiFi co-processor and button turned out to sit on the same pins as the boards already supported, so I could reuse most of the description. I configured it from the published schematic, as I did at first for the NANO and Guition targets. ~~It has not been run on one yet.~~ People have since [run it on one](/boards/p4-poe/).

**2 families of chip, 2 images.** The ESP32-P4 exists as pre-3.0 and rev 3.x silicon, and neither will start on the other's image, because the header carries both a minimum and a maximum revision. A product code does not tell you which chip is in the box, so I publish both: `p4-eth` and `p4-eth-rev3`, `p4-poe` and `p4-poe-rev3`. Check the boot log, which prints `chip revision:`. On rev 3.x you also get the faster capture path and a writable microSD card.

The round LCD's pins now have defaults for each board. Before, there were 5 numbers that were right for one board. The NANO's values come from [@DaveDavenport](https://github.com/DaveDavenport), who worked out what that board can spare. A device already set up keeps its own values.

[Release v.0.26.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.26.0)
