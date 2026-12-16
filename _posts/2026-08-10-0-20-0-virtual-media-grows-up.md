---
title: 0.20.0 - virtual media grows up
description: The computer sees an ISO as a CD-ROM and any other image as a disk, and you can give it the whole microSD card at once.
tags: media, storage
date: 2026-08-10
image:
---

The device has been able to give the computer a disk image since 0.2.0. This release fixes 2 things you kept running into.

**The right kind of drive, chosen for you.** Installers expect an optical drive, and a lot of them refuse to boot from anything else. The computer now sees an `.iso` as a CD-ROM and anything else as a removable disk, with nothing to set. You can still force either one when a file is misnamed, and switching re-plugs the USB drive for you.

**The whole card as one drive.** A new item in the Media panel gives the computer the entire microSD card as a USB drive, with every file on it. On rev 3.x boards (and on rev 1.3 since [0.49.1](/blog/0-49-1-the-rest-of-the-boards/)) it is read-write, so the computer can copy files onto it. That gives you a way to get data off a computer with no network. While the computer has the card, the console does not touch it, so there is only ever one owner. When you take it back, the console reads the card again, even if the computer reformatted it.

Uploads now show the speed and an estimate of the time left, so you can see that a slow multi-gigabyte write is moving.

[Release v.0.20.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.20.0)
