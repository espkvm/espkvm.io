---
title: 0.24.0 - point a phone at the screen to get in
description: The round LCD shows the rescue hotspot as a QR code, and the certificate now names the address DHCP gave the device. The panel also shows when you hold the reset button.
tags: display, network, security, video
date: 2026-08-18
image: /assets/blog/0-24-0-point-a-phone-at-it/qr.webp
---

The device opens its rescue hotspot when you cannot reach it any other way, so until now it had no way to show you the hotspot's password. Now, while the hotspot is up, the round LCD fills its whole face with a QR code. Point a phone at it and the phone joins. Mono OLEDs do not show the code, because a phone cannot focus on one that small.

**The certificate names the DHCP address.** Before, only a static address was put in the certificate, so if your device used DHCP and you typed its IP, you landed on an untrusted page. You could click through for the console, but not for the video: a browser refuses a `wss://` stream to a mismatched certificate and gives you no way to accept it. The device now records the address when it arrives and names it in the certificate from the next restart.

**You can see that the button works.** When you held the board button to clear a forgotten password, nothing showed whether the button was even wired. Now the panel fills a ring around its rim as you hold, empties it if you let go too early, and says what it cleared.

There are 2 fixes to memory use as well. The round LCD's framebuffer was not aligned the way the SPI driver wants, so every frame was copied through internal memory. This chip has about half a megabyte of that, shared with TLS, USB, networking and the video encoder, so turning on a display could take the video down. The other fix is for when the H.264 encoder cannot get its large contiguous block of memory. The device now says so once, with the actual memory figures, and carries on in MJPEG. Before, it retried 30 times a second forever.

[Release v.0.24.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.24.0)
