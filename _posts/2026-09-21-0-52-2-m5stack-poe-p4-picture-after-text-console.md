---
title: 0.52.2 - Fixed: no picture on the M5Stack PoE-P4 after the target switches to a text console
page_title: Fixed: no picture on the M5Stack PoE-P4 in a text console - ESP-KVM
description: The picture vanished when the computer switched to a text console. The firmware already had a recovery for this, but it was behind a check that this board could never pass.
tags: video, diagnostics, console
date: 2026-09-21 06:00
---

Someone switched the computer on the other end to a text console, and the picture went. Switching back to the desktop did not bring it back, and 10 minutes later it was still gone.

## What the chip said

The bridge (the HDMI capture chip) on that board is an LT6911D, and it was still alive. It answered on I2C, it gave its chip id, and it still reported a pixel clock. But it did not report a mode:

```
W lt6911: no mode from the chip: clk 37 MHz, 00 00 00 00 00 00 00 00
W video: HDMI signal lost (SYS_STATUS=0x00)
```

The bytes that should hold the timings are all zeros. The chip had lost its lock on the source and was not taking it back.

A restart of the device fixed it at once. That was a useful clue, because a restart does one thing to the bridge: it pulls its reset pin.

## The answer was already there

The firmware watches for this. When a source goes quiet but still has power, the firmware offers it a fresh hotplug after 10 seconds, then 20, then 40. This recovery has been in the firmware for months.

On this board it could never run, for 2 reasons, and each was enough on its own. The firmware checks DDC5V, the source's own 5 volts on the input, and only the other bridge this project supports reports it. Even past that check there was nothing to do. A hotplug cycle means pulling the hotplug line, and on this chip that line belongs to the chip's own firmware.

Now the driver for each bridge says whether its DDC5V means anything. If the bridge cannot tell, the firmware tries the recovery anyway, but stops after 3 tries, because a computer that has gone to sleep on purpose should not be disturbed all night. If the bridge has no hotplug line of its own, the firmware pulls its reset pin instead.

## The wrong turn

My first version used the pixel clock in place of DDC5V. I assumed that a number there means a source is driving the wire.

A few hours later the picture went again, and 3 resets did not help. The screen had gone to sleep, and the clock register still read 37 MHz, from the mode that had been playing. The firmware had spent the evening resetting the chip with no source there. I had believed the number because it was right for the source that was there before.

I removed that. The driver now reports that it has no DDC5V, and the firmware makes its 3 tries.

## What the reset needed

The resets were also failing for a second reason, and this one was my bug.

This chip takes about 2.5 seconds to lock. Reading its mode takes its register bus away from its own firmware for 13 transactions. If you poll it every 2 seconds while it is trying, it never finishes. My recovery reset did exactly that. The same reset at start-up worked every time, because nothing polls the chip yet at that point.

After a reset the firmware now leaves the chip alone for that time.

## Two console fixes

I found 2 problems in the console on the same night. When I signed back in to a browser tab that had been open for hours, it showed "The device is restarting", a notice from a session that had ended long before. The sign-in page hides the notice but does not remove it, and the timer that would remove it does not run in a tab the browser has frozen.

The second problem was worse: the socket that would have replaced the notice was not coming. It waits longer each time the device refuses it, and the device refuses it whenever nobody is signed in. By morning it waits 30 seconds between attempts. Signing in now reconnects at once, which also gives you the keyboard and the mouse back half a minute sooner.

## Still open

Nothing the chip reports separates a screen that has gone to sleep from a chip that has lost its lock. The driver now writes out a block of its registers each time a mode goes, so that I can compare the 2 cases. One of those bytes should differ.
