---
title: 0.7.0 - a second board, and a release for each
description: ESP-KVM now runs on the Espressif ESP32-P4 Function EV board as well as the Waveshare one, and CI builds and publishes every board separately.
tags: hardware
date: 2026-07-26
image: /assets/blog/0-7-0-a-second-board/board-funcev.webp
---

Until now there was one board and one firmware image. Now there are two.

The ESP32-P4 comes in 2 silicon families, and an image built for one will not start on the other, because the image header carries both a minimum and a maximum chip revision. The Waveshare ESP32-P4-ETH has an older revision and the Function EV board has rev 3.2, so each needs its own image.

What changes for you:

- CI builds every board and gives it its own release files, with the board name in the file name
- every board gets its own update manifest, so a device only checks for images that will run on it
- the plain files stay where they were, so devices flashed before this release keep updating as they did

A board is described by a settings overlay and needs no code of its own, so the next one is cheap to add.

[Release v.0.7.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.7.0)
