---
title: 0.28.0 - reading the screen as text, and watching it while you are away
description: Select and copy the words off a BIOS screen instead of typing them out, and let the device raise an alert when a phrase you chose appears.
tags: screen-text, diagnostics, video
date: 2026-08-21
image: /assets/blog/0-28-0-reading-the-screen-as-text/clip.webp
---

To get a serial number or an error code off a BIOS screen, you used to read it off the picture and type it out somewhere else. Now press Select and sweep the mouse over the picture as you would on a web page, or press Copy and take the whole screen. A UEFI boot menu, memtest and a Linux console all come back as text.

I recorded a short silent clip of a NixOS boot menu. I select lines with the mouse while moving up and down the menu at the same time, so you can see it is the live screen.

[Watch it on YouTube](https://youtu.be/QGABqgAR5H0). It has no sound. Nothing is installed on the computer, and it has not booted yet.

**It is not OCR.** A character generator draws a text screen as a fixed grid with one fixed bitmap per character. The device looks up each cell in a table of the shapes the font has. If the cell matches, the character is certain. If it does not, you get a question mark and can see which cells were not read. The device never returns a guess.

It knows 3 fonts: the one a legacy BIOS draws with, the one a Linux console draws with (a different font, where 5 printable characters differ, including f and v) and the one a UEFI console draws with.

**The device can watch the screen when nobody is.** Give it a phrase or two, such as `no boot device` or `kernel panic`. While the console is closed, it reads the screen once a second, raises an alert the moment a phrase appears, and clears it when the phrase goes. It logs both, and Home Assistant gets a sensor with the matched text. This is off by default, and while it is off it costs nothing.

Also in this release:

- EDID profiles can cap the computer's output at 720p or 1024x768. On older silicon that is the difference between 7 frames a second and something you can work in.
- The Pins tab now draws the board's expansion header the way it is printed, where it used to list GPIO numbers.
- Paste now supports Czech, Ukrainian and Lithuanian.

[Release v.0.28.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.28.0)
