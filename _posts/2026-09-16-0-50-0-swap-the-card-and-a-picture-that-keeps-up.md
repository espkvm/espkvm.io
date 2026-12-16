---
title: 0.50.0 - swap the card while it runs, and a picture that keeps up
description: You can take the microSD card out and put it in without a restart, even in the middle of a copy. And on a still screen the MJPEG picture no longer shows the screen as it was before your last key.
tags: storage, video, console
date: 2026-09-16
---

This release has 2 main changes. One is a feature I had been putting off. The other is a fix for a bug that a reader found while working in a BIOS. It had been there since the first MJPEG stream.

## The card can come and go

Until now the device looked at the microSD slot once, at boot. If you took the card out, the computer kept a drive that no longer answered. If you put one in, nothing happened until a restart.

Now the device checks the slot every 5 seconds while the card is idle. The check is one sector read. Pull the card and the drive disappears from the computer. Push it back and it mounts at 40 MHz, and the device offers it to the computer again.

A card that the computer is reading is never idle for 5 seconds, so that check alone would miss the worst case. For that reason a read that fails also asks for a check. I pulled a card in the middle of a copy, and the device noticed 4.6 seconds later.

While testing I found 3 more bugs:

- One pulled card dropped the bus from 40 MHz to 2 MHz in 10 milliseconds.
- An empty slot wrote 5 lines to the log every 5 seconds.
- With no card in, the whole-card medium logged an error.

A pulled card now costs one speed step, and an empty slot writes nothing to the log. One limit stays: on a board that uses WiFi, the WiFi chip shares the SD controller with the card, so the device picks up a card put in after boot only after a restart. It notices a card being pulled out on every board.

## The picture was one step behind

A reader wrote that working in a BIOS through the console was hard, because the picture always showed the screen before the last key. You press down and see the old menu. You press down again and see the menu after the first press.

A browser shows an MJPEG stream as a row of images. It draws an image when the marker that ends it arrives. My firmware sent that marker at the start of the next image. At 30 frames a second nobody sees the delay. But on a still screen the device sends a new image only when something changes, or every 5 seconds. So each image waited for the next key or for 5 seconds to pass.

Each image now carries its own end marker. I measured the same still screen on the Function EV:

| | Old firmware | New firmware |
|---|---|---|
| End marker of the first image | 5.0 s after the image | 45 ms after the image |

H.264 never had this bug, because it sends every frame even on a still screen.

[Release 0.50.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.50.0)
