---
title: Compiled for a debugger all along
description: 0.46.2 is the first build at -O2. Also why a device with 314 KB of free RAM could not find 155 KB of it, and a watchdog that now restarts the device.
tags: video, diagnostics, update
date: 2026-09-13
---

0.46.2 has no new feature. It has 3 changes I should have made a long time ago. I found them in one evening of reading the build configuration instead of the code.

## -Og

ESP-IDF compiles at `-Og` by default. That setting is for debugging: it keeps variables where a debugger can watch them and skips most optimisations. I had built every release so far that way, including the capture path, the frame conversions and TLS.

0.46.2 is built at `-O2`. The frame rate at 1080p is the same 22 fps (27 since faster memory in [0.69.0](/blog/0-69-0-faster-memory-faster-h264/)), because the encoder is hardware and was never the bottleneck. The code that runs on the CPU beside it changes: the pixel-format conversion, the text-screen scanner, the TLS handshake and the web server.

With optimisation on, the compiler also found a bug. The firmware built the Home Assistant state message in a buffer sized for a short screen alert. Since 0.41 the alert names every matched phrase at once. With a long list the JSON would have been cut off in the middle of a field, and the program reading it from the broker would have thrown it away. The buffer now fits the worst case, and the device does not send a payload that still does not fit.

## 314 KB free, 132 KB usable

The H.264 encoder wants about 155 KB of internal RAM in one piece for its reference frame, and the component cannot use PSRAM for it instead. Twice in 0.46.0 a rebuild of the encoder failed while the log showed 314 KB free and the longest run at 132 KB.

The network code made the holes. The allocator sends anything up to 16 KB to internal RAM first, and a TLS record buffer is exactly 16 KB. Every connection the browser opened took 20 KB of internal RAM and gave it back later. After enough of them there was plenty of free memory, but it was in small pieces.

The threshold is 4 KB now, so TLS buffers go to PSRAM. Code that needs DMA-capable memory asks for it explicitly and is not affected. After 7 hours of streaming the longest free run is 160 KB and has not moved.

The diagnostics now report both numbers, `internalFree` and `internalLargest`. The second one decides whether the encoder can start, and until now you could not see it anywhere.

## A hung task is a reboot now

The task watchdog was enabled, but it watched only the idle tasks, and when it fired it wrote a warning and carried on. If the capture loop or a USB worker got stuck in a call, you would have had a black screen until somebody pulled the plug.

The watchdog now covers the capture loop, the encoder and the USB worker. If one of them hangs, the device restarts and leaves a core dump in flash. The limit is 10 seconds, because a codec switch may have to wait 5 for a slow viewer to let go.

There is one more fix. When H.264 failed to start at boot, the device fell back to MJPEG and saved that as the preference, so it never tried H.264 again. Now it falls back for that boot only.

[Release 0.46.2 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.46.2)
