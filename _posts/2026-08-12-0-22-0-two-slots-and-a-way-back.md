---
title: 0.22.0 - two firmware slots, and a way back
description: The firmware panel shows both slots and can boot the other one, so you can go back to a build that worked without a cable.
tags: update, video
date: 2026-08-12
image:
---

The device has always kept 2 firmware slots. It installs an update into the one it is not running from, so a bad update can undo itself. Until now you could not see any of that.

The firmware panel now lists both slots: the version in each, which one is running, and whether it is confirmed or still on trial. Next to the other slot is a "Boot this" button that switches and restarts, so you can go back to the previous build with a click and no cable. The button refuses a slot with no valid image, so it cannot leave the device unable to start.

2 fixes in the same release:

- The Function EV board booted slowly and noisily after a library update changed its start-up. The WiFi co-processor and the microSD card were fighting over a shared bus. It is back to a few seconds.
- A browser's H.264 decoder can stall and fill the picture with rubbish that even a keyframe will not clear. The console now notices that no frames are coming out and rebuilds the decoder, and if that does not help it falls back to MJPEG. Before, you had to reload the page.

[Release v.0.22.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.22.0)
