---
title: Compare the boards side by side
description: A new page puts the ESP32-P4 boards that run ESP-KVM in one table and marks the best of the ones you choose. It lists chip, memory, network, capture, the port to the computer and the measured frame rate.
tags: boards, hardware
date: 2026-10-12 21:30
image: /assets/blog/compare-boards/hero.webp
---

ESP-KVM runs on 15 ESP32-P4 boards now, and 10 of them have been tried on real hardware. Each board has its own page, but to choose between them you had to open several and remember the numbers.

[Compare boards](/boards/compare/) puts them in one table:

- the chip revision, PSRAM, flash and the size of the board
- Ethernet, PoE and Wi-Fi
- which HDMI-to-CSI adapter fits and the camera connector it plugs into
- the port to the computer you control, microSD, HDMI-CEC and HDMI audio
- the frame rate I measured, where I have one

Pick the boards you are choosing between and the page hides the others. Green marks the best value in a row among the boards shown. "Only the rows that differ" hides the rows where they are all the same.

The page address keeps your choice, so a link like [this one](/boards/compare/?b=p4-eth,funcev,p4-poe,m5-poe-p4) opens the same 4 boards for someone else.

"Untested" means I built the image from the vendor's schematic and nobody has run it yet. The pages of those boards now have a link that opens a prefilled post in Discussions. If you have such a board, write a few lines there about what worked, and I can move it to tested.
