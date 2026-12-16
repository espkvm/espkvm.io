---
title: 0.10.0 - phones, and taking turns at the keyboard
description: On a phone the screen works as a trackpad. If somebody else is already using the keyboard, a second person sees that and can take control.
tags: console, mobile, input
date: 2026-07-28
image:
---

This release is about phones and about several people using the console at once.

**Touch mode.** A phone has no mouse pointer, and the console used to act as if it had one, which made it unusable. On a touch screen the picture is now a trackpad. One finger moves the pointer, a tap is a left click and a tap with 2 fingers is a right click. Drag 2 fingers to scroll, or press long and then drag to hold the button down. The on-screen keyboard types through the layout of the computer you control, as paste already did. Touch mode switches itself on when the browser reports a coarse pointer, and there is a Touch button for when it gets that wrong.

**One driver at a time.** Until now every new viewer took the keyboard from whoever had it, and the one who lost it was not told. Now the first client has control and keeps it. A second viewer gets a banner saying somebody else is driving, with a "Take control" button. After that the previous person can still watch and can ask for control back.

[Release v.0.10.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.10.0)
