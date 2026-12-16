---
title: 0.41.1 - a fix that was there and did nothing
description: I shipped a WiFi fix and never called the function. The person who reported the bug found the missing line himself. While checking that release I also found a crash that had looked like 3 different bugs.
tags: hardware, network, video
date: 2026-08-29
image:
---

The Waveshare ESP32-P4-WIFI6 pulls its 6 SDIO lines up through 51k where Espressif ask for 10k. The WiFi co-processor uses one of those lines to say it has data, and a weak pull-up is enough to lose that signal. The ESP32-P4 has pull-ups of its own inside, so in 0.40.1 I switched them on for that board.

It did nothing. I had written the function and the setting, and never called the function. The person who reported the stall flashed it, saw no change, read the code, found the missing line, and sent the patch. With the call in place it went through resets, reassociations, 10 disconnect cycles and a hundred requests in a row with no errors, at the full bus speed. So 0.41.1 has his line and one of mine: the components I maintain here now fail to build if they contain a function nothing calls. The compiler warning had been in the build log all along.

Then, while I was checking that the release changed nothing else, the device rebooted on me. Closing a tab that was watching the H.264 stream could take the whole device down, because the task sending video was still writing a frame into a TLS session the web server had already freed. The crash came later, in whatever asked for memory next. That is why over the past week the same bug had looked like 3 different ones: a dead web interface, a failed update, and a stream that stopped. I made a build with heap poisoning on, and it named the freed object at the moment of the bad write. Sending and closing a session now take the same lock. I forced 24 disconnects in a row with no crash, and the same build without the fix died on the second.

[Release v.0.41.1 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.41.1)
