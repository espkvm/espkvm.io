---
title: 0.21.0 - a little screen on the box itself
description: Solder on a small OLED or a round colour LCD and the device shows its address, its link and its health without a browser.
tags: display, hardware
date: 2026-08-11
image: /assets/blog/0-21-0-a-little-screen-on-the-box/round-pages.webp
---

Until now you could only see the device's state in the browser. Standing next to the box, you could not tell whether it was on the network at all.

You can now solder on a small mono OLED, an SSD1306 or SH1106. The device finds it automatically on the capture chip's I2C bus, so it costs no pins. A round GC9A01 colour LCD works too. Turn it on in Settings and the panel shows a boot logo, then cycles through its pages: the IP address, the link, what the capture sees, and health with temperature and memory bars.

The display is off by default. It stays out of the video encoder's way, so switching it on costs you no frames.

The 3 pictures above show the round LCD on one of my boards: the boot logo, the network page with the address to type, and health.

![A 128x64 mono OLED soldered to the capture chip's I2C bus, showing the network page: the link it is on, its address, and the name it answers to.](/assets/blog/0-21-0-a-little-screen-on-the-box/oled.webp)

A short silent clip of the round one running:

![A frame from the clip: the round LCD on the bench, cycling its status pages.](/assets/blog/0-21-0-a-little-screen-on-the-box/video.webp)

[Watch it on YouTube](https://youtu.be/WU9WUWKaP9g) (about a minute, no sound).

**Pins from the console.** To wire a display you have to choose GPIOs, so the pin settings are now drop-downs of the pins that are free. A new Pins tab shows the whole map: what the board reserves, what you have assigned, and what is left. The ATX pins are on that map too, so 2 features can no longer claim the same pin without you noticing.

[Release v.0.21.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.21.0)
