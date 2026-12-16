---
title: 0.3.0 - it knows what the target is running
description: The device guesses the operating system from how the computer talks to USB. It also keeps a rescue image in its own flash, and no longer rolls back updates that worked.
tags: input, media, update
date: 2026-07-24
image:
---

The Meta key is Win, Cmd or Super depending on the system, and the useful key combinations differ too. The device now guesses whether the computer runs Windows, macOS, Linux or Android from the way it enumerates USB, which means how it asks a new USB device what it is. The console shows you the guess and the raw fingerprint it read. If the guess is wrong, correct it in the settings.

The console then labels the Meta key for that system and offers the combinations that make sense there. On Linux you get the magic SysRq sequences REISUB and REISUO, which reboot or power off a hung computer without losing the disks, and Ctrl+Alt+F1 to F6 for virtual terminals.

You can also keep a rescue image inside the device. Something small and bootable, such as iPXE, memtest or a DOS floppy, fits in a 4 MB flash partition, and the computer sees it on the same USB drive as the card. You do not need a microSD card for it, and unlike the card you can write it from the console.

I also fixed a bug in network updates. New firmware could come up, work, and then be rolled back at the next reset. The device now confirms the image as soon as you can reach it and flash it again. Before, it waited until every last peripheral had started.

[Release v.0.3.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.3.0)
