---
title: 0.38.0 - a mouse jiggler
description: A computer left alone locks its screen and asks for a password. The device can now nudge the mouse one pixel and back, as often as you like.
tags: input, console
date: 2026-08-27
image:
---

You leave a computer running something long, come back, and the screen is locked. To see what you were watching, you have to type a password over a KVM.

Set an interval in Settings and the device nudges the pointer one pixel and puts it straight back that often. You see nothing move on the screen, and the computer counts it as somebody being there.

The jiggler runs on the device, because it is for a computer nobody is sitting in front of. In a browser tab it would stop when you close the tab. It pauses while you are using the mouse yourself, and does nothing when no computer is attached. It is off by default.

I also fixed the update popup. It used to stay lit up behind the full-screen restart panel, with its own progress bar visible through the frosted background. Long version names also made it wide enough to scroll sideways. Both are gone.

[Release v.0.38.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.38.0)
