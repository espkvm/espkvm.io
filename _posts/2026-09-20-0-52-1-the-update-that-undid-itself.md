---
title: 0.52.1 - Fixed: after an update the device rolled back to the old version
description: An update would install, reboot, and come back as the old version. The new image was fine but never got to run, because the old firmware broke the next boot on its way out.
tags: ota, diagnostics, video
date: 2026-09-20 21:00
---

I released 0.52.0 in the evening. Within the hour I had a report: "does not start."

That is a bad report on a KVM, because the box is often the only way to reach the machine it is plugged into. The device has 2 firmware slots for this reason, and the fallback did work: the board was up on the previous version. But to the person using it, the new version refused to start.

## The image was fine

I flashed the released image over the cable and watched it boot. Then I did it 6 more times, 5 of those with the slot marked the way an update leaves it. It booted fully every time.

So the image starts, and something else was rolling it back.

## What the device's log said

Serial on this board is the chip's own USB, and a restart makes the port disappear. Because of that nobody had ever captured the log of a failing boot.

The device also keeps its own log, which survives a reboot. Every boot writes what ended the run before it:

```
--- boot: v.0.52.0 ---
boot: after another watchdog (rst 0x10); running ota_1 (confirmed)
```

The reset came from a watchdog and was not a crash. The boot after the update hung before it could print a line, the watchdog reset the board, and the bootloader read that second reset as "the new image does not run".

I ran 3 updates and got 3 rollbacks, with the same line every time. It only happens with a picture coming in, so it had looked random for weeks.

## The cause

The capture receiver writes every frame straight into memory, and at 1080p30 it is busy nearly all the time.

An update ends with a software restart, which does not cut the power. The system stops what it can on the way out. It aborts this transfer, but a transfer already running on the bus cannot be stopped in the middle. The restart can cut a write in half, and what that leaves behind is enough to hang the next boot.

The fix is to stop the receiver properly first: close the input, let the transfer end between frames, then reboot. I attached this to the restart itself, so every deliberate reboot in the firmware gets it.

Before the fix, 3 updates gave 3 rollbacks. After it I ran 18 in a row, and none of them rolled back.

It also explains 2 rollbacks, one in August and one last week, that I could not account for and had written off as intermittent. They needed a signal on the input.
