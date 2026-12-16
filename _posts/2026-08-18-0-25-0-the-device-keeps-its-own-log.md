---
title: 0.25.0 - the device keeps its own log
description: The log now survives a restart, so you can still read what a failed boot said after the device has come back on firmware that works.
tags: diagnostics, display, update
date: 2026-08-18
image:
---

When a device misbehaves and reboots, its log is lost. To catch the fault you needed a serial cable plugged in before it happened, which nobody does.

The device now keeps a log in a small ring in memory that a restart does not clear. After a boot that failed, you can come back on a working firmware and read what the failed one said. Open Diagnostics, then "Download the log".

The log holds no passwords or keys. It does name your network, your addresses and the MAC. The console says so where you download it, because people paste this file into issues.

**The update shows on the little screen** too: the percentage while the image arrives, then verifying, then restarting, and what went wrong if something did. The console gives up its video connection during an update, so if you are standing at the box you have somewhere to look.

I also fixed a bug that has now happened twice. Adding an endpoint pushed the web server's route table past its end, and the route that fell off was the keyboard and mouse channel. Registering past the end used to fail without a message. It is now written to the log.

[Release v.0.25.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.25.0)
