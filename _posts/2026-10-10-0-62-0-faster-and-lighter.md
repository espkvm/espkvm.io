---
title: 0.62.0 - 155 ms from your mouse to the picture, and twice the free memory
description: H.264 in the browser lost 170 ms of delay, and a button measures the whole round trip. Video adapts to a slow link, I cut task stacks to what they use, and a restart no longer signs anyone out.
tags: console, video, hardware
date: 2026-10-10 18:00
image: /assets/blog/0-62-0-faster-and-lighter/hero.webp
---

This release is mostly about speed and memory. I measured every number below on the devices.

## A button that measures the delay

The Video readout (click the video figures in the status bar) has a new button, "Measure the delay". It gives you a few seconds to let go of the mouse. Then it moves the target's pointer back and forth and times how long until the picture in the browser shows it. That covers the whole round trip: the browser, the network, the device, USB, the target drawing its cursor, HDMI, capture, the encoder and the decoder. The readout also shows how much of that is the device and how much is the browser.

It needs a visible pointer and a still screen, and tells you when it cannot see a pointer.

## H.264: 170 ms less

With the button I found that H.264 was much slower than MJPEG, 250 to 370 ms against 160. The device took 75 ms of that. The browser took 174.

The ESP32-P4's encoder makes no B-frames, but the stream did not say so. Without that, Chrome's decoder held about 4 frames back before it showed one. The device now writes "frames are never reordered" into the stream's header, and the console adds it to a stream from older firmware. The browser's share went from 174 ms to 2, and the whole round trip at 1080p to about 155 ms, the same as MJPEG. Since [0.70.0](/blog/0-70-0-half-the-delay/) it is 58 ms at 1080p50 and 86 ms at 1080p30.

On the M5Stack Unit PoE-P4, where H.264 runs at 5 to 16 fps, 4 frames held back were most of a second. There the round trip at 720p is now about 185 ms.

The whole round trip, from moving the mouse to seeing it in the picture:

| Board | Video | Before | Now |
|---|---|---|---|
| [Function EV](/boards/funcev/) | 1080p H.264 | 250-370 ms | about 155 ms |
| [Function EV](/boards/funcev/) | 1080p MJPEG | about 160 ms | about 160 ms |
| [M5Stack Unit PoE-P4](/boards/m5-poe-p4/) | 720p H.264 | not measured | about 185 ms |

Decoding H.264 in the browser:

| Board | Before | Now |
|---|---|---|
| [Function EV](/boards/funcev/) | 174 ms | 2 ms |
| [M5Stack Unit PoE-P4](/boards/m5-poe-p4/) | not measured | 2 ms |

I fixed 2 smaller things on the way. The USB keyboard and mouse asked the target to poll them every 64 ms instead of 10, because at high speed that number is an exponent. Now it is 1 ms. And on the M5Stack board at 1080p60 the device now lets through only the frames it can use, which took H.264 from 5.5 to 7.2 fps and MJPEG from 9.6 to 11.

| Board | Video | Before | Now |
|---|---|---|---|
| [M5Stack Unit PoE-P4](/boards/m5-poe-p4/) | 1080p60 H.264 | 5.5 fps | 7.2 fps |
| [M5Stack Unit PoE-P4](/boards/m5-poe-p4/) | 1080p60 MJPEG | 9.6 fps | 11 fps |

## A slow link no longer stutters

Over WiFi the picture used to run smoothly for a second and then stutter. When a viewer could not take a frame, the device skipped it and made it wait for a keyframe, which is many times bigger than a frame and filled the link again. Now the device sends less. 2 misses in a second cut the H.264 bitrate, or the JPEG quality, by 30%, down to a quarter, and every 3 clean seconds give a quarter back. The Video readout tells you when the device is doing this.

I also fixed a problem in "Ethernet with WiFi as the backup", where espkvm.local could answer with the WiFi address, the slower of the two. While the cable is up, only Ethernet answers now.

## Twice the free memory

The ESP32-P4 has 32 MB of PSRAM but only about half a megabyte of internal RAM, and TLS needs the internal kind. A new memory page, `GET /api/v1/system/memory`, lists every task with its stack and how much of it the task ever used. The stacks took 220 KB, and most of each was never touched, because I had guessed the sizes. I measured them over hours of use, plus a Telegram message and a clip, and cut each to 1.5 to 2 times its peak. On the Function EV free internal RAM went from 31 to 66 KB, and the lowest it got from 10 to 50. The shortage of that RAM was why the console sometimes could not open a connection.

| Board | Internal RAM | Before | Now |
|---|---|---|---|
| [Function EV](/boards/funcev/) | free | 31 KB | 66 KB |
| [Function EV](/boards/funcev/) | the lowest it got | 10 KB | 50 KB |
| [Function EV](/boards/funcev/) | free DMA-capable, what TLS uses | 5 KB | 41 KB |
| [M5Stack Unit PoE-P4](/boards/m5-poe-p4/) | free | 121-134 KB | 175 KB |

With the extra memory, both boards took 36 HTTPS connections at once while streaming, without a single failure.

## Smaller things

- **A restart no longer signs anyone out.** The device keeps sessions in flash, as a hash of each token, so after an update the console carries on.
- **Several screens.** On a target with 2 monitors the absolute pointer covers the whole desktop. Settings -> Input -> Several screens -> "Find this screen" works out where the captured screen sits. It sometimes needs a second run.
- **Wake the target.** A screen that went dark after idling sends no HDMI at all. The console now nudges the mouse when it opens to "No signal", and that screen has a button for it.
- **The button on the box can switch the network:** hotspot on and off, the next mode, or Ethernet and WiFi.
- **A gamepad-only USB mode now explains itself.** A bar says that the keyboard and mouse are off and brings them back.
- **Uploads no longer fail with "out of memory"** after a few hours.

[Full changelog](https://github.com/espkvm/espkvm/blob/main/CHANGELOG.md) · [Release](https://github.com/espkvm/espkvm/releases/tag/v.0.62.0)
