---
title: 0.6.0 - the console gets out of the way
description: The firmware version is now a badge that shows updates and their progress. Diagnostics and media moved out of Settings, and the button rail can switch sides.
tags: console, update
date: 2026-07-25
image: /assets/blog/0-6-0-the-console-gets-out-of-the-way/console.webp
---

I rearranged the console so that less of it covers the picture.

- The firmware version is a badge in the status bar. It shows a dot when a newer build is published, and its outline fills like a progress ring while an update installs. Click it to open the whole firmware panel.
- Live diagnostics (chip temperature, memory, uptime and ESP-IDF version) moved from the Settings page to a rail button. The button itself shows the temperature and a rough uptime.
- The guessed operating system has its own rail button next to it. Click it to see the raw USB fingerprint behind the guess.
- The image list, the choice of medium and uploads moved from Settings to the Virtual media panel.
- The rail and its panels now open on the same side, and a setting moves them both to the left or the right.

[Release v.0.6.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.6.0)
