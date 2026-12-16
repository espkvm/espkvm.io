---
title: 0.30.0 - any size of little OLED
description: The status display no longer has to be a 128x64 panel. It supports 6 SSD1306 sizes and 4 SH1106 ones, and a shorter panel drops the lines you need least.
tags: display
date: 2026-08-22
image:
---

The status display used to assume a 128x64 panel, but plenty of the cheap modules have another size. SSD1306 also comes as 128x32, 96x16, 72x40, 64x48 and 64x32, and SH1106 as 128x32, 96x16 and 64x48.

All of them work now. You pick controller and size from one list, because the same chip drives every size and does not report which one it has. Devices already set up keep the panel they had.

A shorter panel shows fewer lines and drops the least useful first, so the address stays and the uptime goes. If a line is too long for the panel, it scrolls one character at a time, and the screen waits for it to finish before moving on. If the address were cut off, it could look like a complete one.

The status pages also have a proper header: the page's name and icon in a reversed bar, with a dot per page so you can see which one you are on and how many there are.

[Release v.0.30.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.30.0)
