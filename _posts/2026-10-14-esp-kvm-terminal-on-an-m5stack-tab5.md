---
title: An experiment - ESP-KVM terminal on an M5Stack Tab5
description: ESP-KVM terminal is new, experimental firmware for the M5Stack Tab5. It shows the computer's screen on the Tab5, with touch, a keyboard and the power buttons, and needs no browser.
tags: hardware, terminal
date: 2026-10-14 22:00
image: /assets/terminal.webp
image_alt: The Tab5 in front, showing the same desktop as the laptop screen behind it.
---

The M5Stack Tab5 is a 5" touch screen with an ESP32-P4 inside, the same chip as in the KVM. ESP-KVM terminal is new firmware that turns it into a console for an ESP-KVM device. You still need the KVM itself: it stays connected to the computer, and the Tab5 shows its picture.

The terminal finds ESP-KVM devices on the network, signs in, and shows the computer's screen at up to about 20 fps at 1280x720. Your finger moves the pointer, or you can use the screen as a trackpad, and a pinch zooms in on small BIOS text. You can type with the Keyboard for Tab5 or with a USB keyboard in the USB-A port. The menu has Ctrl+Alt+Del and the computer's power, reset and Wake-on-LAN buttons. It works over Tailscale too.

I recorded [a 26-second video of it](https://youtu.be/fkVMvvYvx0U): a clip plays on the laptop, and the Tab5 keeps up over Wi-Fi.

Set the device's codec to MJPEG, because the Tab5's chip has no H.264 decoder. With ESP-KVM 0.65.0 or newer the terminal acks frames, which keeps the picture smooth on Wi-Fi.

This is an experiment. I do not know yet how many people want a KVM screen they can hold, or how well it works outside my desk. If you try it, or decide you would never use it, [vote and tell me here](https://github.com/orgs/espkvm/discussions/75). A "no" is useful to me too.

The [ESP-KVM terminal](/terminal/) page says what it does and how to install it.

[The code and the releases on GitHub](https://github.com/espkvm/espkvm-term)
