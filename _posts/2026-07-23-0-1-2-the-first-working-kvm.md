---
title: 0.1.2 - the first working KVM
description: The first tagged builds. They capture HDMI, act as a USB keyboard and mouse, serve a web console over HTTPS, and update over the network.
tags: hardware, video, input
date: 2026-07-23
image: /assets/blog/0-1-2-the-first-working-kvm/diagram.svg
---

With 2 small boards, about 30 dollars of hardware, you can see and control a computer from a browser even when it has no working operating system.

What the first releases do:

- capture the computer's HDMI output, and follow it when the resolution changes
- send the picture as MJPEG, or as H.264 encoded by the chip itself
- act as a USB keyboard and mouse, so you install no software on the computer
- serve a web console over HTTPS with a login, and reset the password when you hold the board's button
- stop the video if the chip gets too hot
- install new firmware over the network, and go back to the old one if the new one does not come up
- mount a microSD card and report what is on it, which virtual media is built on a day later

0.1.1 brought the parts around that: the release pipeline, the update manifest, and the flasher that writes a board from the browser.

[Release v.0.1.2 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.1.2)
