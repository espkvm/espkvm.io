---
title: JetKVM Mini W
h1: JetKVM Mini W custom firmware
page_title: JetKVM Mini W custom firmware - open-source ESP-KVM for the Wi-Fi Mini
description: Open-source custom firmware for the JetKVM Mini W, the Wi-Fi model on the ESP32-P4X. ESP-KVM runs on a user's Mini W, over Wi-Fi, and is ready to install.
kind: device
status: tested
order: 901
role: The device, community-tested, Wi-Fi
summary: The Wi-Fi model of the JetKVM Mini, with an ESP32-C5 for Wi-Fi 6 in place of the Ethernet. Everything else is the same as on the Mini.
spec.Chip: ESP32-P4X, rev 3.x
spec.Memory: 32 MB PSRAM, 16 MB flash
spec.Capture: HDMI in, built in (TC358743)
spec.Network: Wi-Fi 6 on 2.4 and 5 GHz (ESP32-C5)
spec.To the target: USB-C
spec.Flashing port: EXT (Power EXT), with USB Debugging turned on
spec.Screen: 240x240 colour (ST7789)
spec.microSD: yes
spec.Power: 5 V, 500 mA, from either USB-C port
spec.HDMI audio: no, the capture chip's audio lines are not wired to the P4
spec.Size: 42 x 42 x 23 mm
link.JetKVM product page: https://jetkvm.com/products/jetkvm-mini
keep_firmware: yes
flasher: jetkvm-mini-w
photo: board.webp
photo_style: product
---

The Mini W is the [JetKVM Mini](/boards/jetkvm-mini/) with an ESP32-C5 for Wi-Fi 6 on 2.4 and 5 GHz instead of the Ethernet port. Everything else is the same. The steps to take before flashing are on the Mini's page.

[@JannF](https://github.com/JannF) runs ESP-KVM on a Mini W ([#109](https://github.com/orgs/espkvm/discussions/109)): the picture, keyboard and mouse, the buttons and the screen work, over its Wi-Fi. The microSD slot has not been tried on it, but it is the same as on the Mini, where I tested it. Make the backup described on the [Mini's page](/boards/jetkvm-mini/) first. At worst the image does not start, and you flash it again over USB.

On the first boot ESP-KVM opens its own setup hotspot, and the screen shows a code to join it. The ESP32-C5 keeps the firmware it ships with.

## What ESP-KVM adds

JetKVM's own firmware for the Mini W does not have these:

- A VNC server. TigerVNC connects to it over TLS, next to the browser console.
- Recordings, screenshots and a dashcam on the microSD card.
- Runbooks: steps that type, wait for text on the screen and press keys, by hand or on a schedule.
- Reading the text off a BIOS or console screen, for runbooks and alerts.
- Alerts to Telegram, ntfy, Discord, email or a browser push.
- WireGuard next to Tailscale.
- Two-factor sign-in with an authenticator app.

JetKVM's firmware for both models is open source, at [github.com/jetkvm/mini](https://github.com/jetkvm/mini). The flagship JetKVM is a Linux computer on a Rockchip chip, so ESP-KVM does not run on it.

ESP-KVM is a separate open-source project. It is not made, sold or supported by JetKVM.
