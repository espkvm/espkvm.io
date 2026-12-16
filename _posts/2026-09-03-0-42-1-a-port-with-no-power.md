---
title: 0.42.1 - the keyboard that died while the machine slept
description: A computer woke from sleep with no power on its USB port, and the device could only say "USB is not active". Now it tells a port with no power from a computer that stopped listening.
tags: diagnostics, input, hardware
date: 2026-09-03
image:
---

The computer went to sleep. When it woke, the keyboard and the mouse were dead.

The console has a button for this, which presents the keyboard to the computer again as if the cable had been pulled and put back. I pressed it 3 times and it did nothing. Restarting the device did not help either. It starts by doing the same thing and then tries 3 more times on its own, and the computer never answered any of the four. Then I pulled the cable at the computer's end, and that rebooted the device, because on this board the computer's 5 volts come back down that same lead. What worked in the end was pulling every cable and giving the board a cold start.

By then I thought that a sleeping computer leaves something stuck on the device's side and only a power cycle clears it. That was wrong, and one flag showed it. TinyUSB tracks whether there is a live bus at all, separately from whether the computer has enumerated the device, and that flag was false. There was no bus. The computer had suspended the bus on its way down, and its port came back from sleep with no power on it. Every re-plug had been toggling a pull-up on a wire with nothing at the other end.

The device cannot fix that from its end, and it should not have offered to. The status pill now separates the 2 cases. If the computer has stopped listening, re-plugging fixes it. If the port has no power, re-seat the cable at the computer or restart the computer. The console offers the repair only when it can work. Both states are on the API too, in `GET /api/v1/system/usbprobe`, next to the enumeration trace.

I changed 3 smaller things the same afternoon:

- The log now records when the bus goes quiet and when it comes back. A keyboard that died over a lunch break used to leave nothing in it.
- A re-plug you ask for by hand now takes a second. It was 100 ms, but a hub is allowed to ignore a change shorter than its debounce, and a button press has no deadline to meet.
- The automatic retry no longer spends its 3 attempts on a port that has no power. It waits, keeps them, and writes one line saying why.

[Release v.0.42.1 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.42.1)
