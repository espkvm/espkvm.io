---
title: Twelve minutes of blocks, then twelve minutes of fine
description: The still-screen fault was an int32 overflow in the H.264 rate controller. Why a higher bitrate made it worse, how I checked the arithmetic on hardware, and why the fix is a one-line version bump.
tags: video, diagnostics
date: 2026-09-12
image: /assets/blog/0-46-1-twelve-minutes/keyframes.webp
image_alt: Keyframe size against time on a still screen at 12 Mbit/s. On esp_h264 1.3.6 the line is flat for 4 minutes and then falls off a cliff; on 1.4.0 it stays flat for 17.
---

The picture went blocky on a still screen, stayed that way for a while, and came back on its own. In 0.46.0 I added a watchdog for it, which was the wrong answer. In 0.46.1 I have found the cause.

## The cause

`esp_h264` is Espressif's H.264 component. Its rate controller decides how hard to compress each frame. To do that it keeps a running total of encoded bits minus allowed bits, with one addition per frame, in an `int32` with no limit on it.

A still screen at 1080p and 4 Mbit/s is allowed about 133,000 bits a frame and produces about 700, so the total goes down by 132,000 every frame. At 22 frames a second it reaches `INT32_MIN` in **about 12 minutes** and wraps around to a large positive number.

After the wrap the controller thinks it has overspent by a huge amount. It raises the quantiser (the compression level) by one step per frame until it hits the ceiling, and you see blocks. 12 minutes later the counter wraps back and the picture recovers.

This explains everything I had measured. No setting helped, because no setting touches that counter. A new encoder cleared the fault, because a new controller starts at zero. A higher bitrate made the wrap come sooner, because a bigger budget means a bigger gap every frame.

There is a second bug in the same function. The clamp on the other error term is written `CLIP3((int)err_sum, -5, 5)` while the macro is `CLIP3(min, max, v)`, so it evaluates `5 > -5` for every input and returns the constant `-5`. That term never did anything.

## Checking it on hardware

I could test this theory, because it predicts that the time to the wrap is inversely proportional to the configured bitrate. With 3 times the bitrate, the picture should break 3 times sooner.

I set 12 Mbit/s instead of 4, left the screen still, switched the watchdog off and recorded the size of the keyframes.

The keyframes stayed at 126.6 KB for 4 minutes, then dropped to 85.4 and then to 27.2. I had predicted the drop at 244 seconds and measured it between 184 and 245. At 4 Mbit/s the same drop takes 12 minutes, so the overflow is the cause.

The green line is the same 17 minutes after the fix.

## The fix

Espressif had already fixed it. `esp_h264` 1.4.0 widens the counter to 64 bits, saturates it at one second of budget, and corrects the argument order in that clamp. I was on 1.3.6 because the version was pinned in the lock file.

My fix is one line that moves the minimum version to `^1.4.0`. I did not need a fork or a patch.

## The watchdog was dangerous

The watchdog in 0.46.0 rebuilds the encoder when keyframes collapse. Twice yesterday that rebuild failed and H.264 went with it. The device fell back to MJPEG and stayed there until a restart.

The encoder needs one contiguous block of internal RAM for its reference frame, about 135 KB at 1080p, and the component cannot use PSRAM for it instead. Freeing a 135 KB block does not reliably leave a 135 KB hole. The log showed 314 KB free with the longest run at 132 KB, so the rebuild failed for the lack of 3 kilobytes.

I kept the watchdog, because it costs nothing when it does not fire. It now measures what the encoder took when it last opened successfully, 155 KB on this board, and refuses to rebuild unless that much is free in one piece. A blocky picture is better than no picture.

## Two more, found while chasing it

**The mouse jiggler had never worked.** It moves the pointer one pixel and straight back so that the computer counts it as activity. The input queue merges movements that are waiting to go out. That is right for a hand on a mouse, but here the two halves added up to zero. The computer received a report with no movement in it, and its input layer drops those. The counter said 1245 nudges while the screen went dark anyway, and 2 nights of my measurements were useless because of it. A nudge is now marked so that the queue cannot merge it with its neighbours, and the computer stayed awake for the first time.

**A console tab left open erased the log.** When its session expires, the tab keeps reconnecting every 30 seconds, which is deliberate. But each refused socket wrote 2 warnings, 875 of them overnight, which is enough to flush the 200-line log in under an hour. I was keeping that log to catch the video fault, and the fault was no longer in it. The device now logs the refusal once, and then at most once a minute with a count of what it skipped.
