---
title: 0.84.1 - Drop a file on the console
description: Ethernet boards no longer run out of memory when a phone watches over a slow link. You can drop files on the console, and the popups on the left work again.
tags: console, network, media
date: 2026-11-15 12:00
---

If you watched a JetKVM Mini or a P4-ETH from a phone over Tailscale on mobile data, the device could run out of internal memory, and the console then said it could not reach it. The network buffers are now in PSRAM on every board, as they already were on the Wi-Fi ones. If memory still gets short, the device closes idle request connections first and keeps the picture going. Until it has enough memory again, you see a yellow mark next to HDMI and USB.

When you drag a file over the console, it splits in two. Drop the file on the left half to put it on the microSD card. Drop a text file on the right half to type it on the computer, after you check it in the Input panel.

Smaller things:

- The screen of a phone or tablet stays on while the picture plays.
- If you installed the console as an app, its icon shows the number of unread notifications.
- With the mouse captured in Chrome, your own computer no longer adds its mouse acceleration to that of the computer you control.

Fixed:

- The temperature, OS and power popups on the left did not work in 0.84.0.
- In Chrome on Android, the keyboard button needed 2 taps after the keyboard was hidden with Back.
- A session that ended while the console was opening showed "Cannot reach the device" instead of the sign-in form.
- The sign-in cookie expired 12 hours after the sign-in even while you used the console.

The full list is in the [changelog](https://github.com/espkvm/espkvm/blob/main/CHANGELOG.md).
