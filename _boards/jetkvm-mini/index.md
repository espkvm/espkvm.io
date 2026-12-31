---
title: JetKVM Mini
h1: JetKVM Mini custom firmware
page_title: JetKVM Mini custom firmware for the Mini and Mini W - ESP-KVM
description: Open-source custom firmware for the JetKVM Mini and Mini W, which are built on the ESP32-P4X. ESP-KVM is tested on a real Mini and ready to install.
kind: device
status: tested
order: 900
role: The device, tested on a real Mini
summary: A small ready-made KVM on the ESP32-P4X, the chip ESP-KVM runs on, with Ethernet. I run ESP-KVM on my own Mini.
spec.Chip: ESP32-P4X, rev 3.x
spec.Memory: 32 MB PSRAM, 16 MB flash
spec.Capture: HDMI in, built in (TC358743)
spec.Network: 100M Ethernet
spec.To the target: USB-C
spec.Flashing port: EXT (Power EXT), with USB Debugging turned on
spec.Screen: 240x240 colour (ST7789)
spec.microSD: yes
spec.Power: 5 V, 500 mA, from either USB-C port
spec.HDMI audio: no, the capture chip's audio lines are not wired to the P4. Sound comes over USB instead
spec.Size: 42 x 42 x 23 mm
link.JetKVM product page: https://jetkvm.com/products/jetkvm-mini
keep_firmware: yes
flasher: jetkvm-mini
photo: board.webp
photo_style: product
---

The JetKVM Mini is a small ready-made KVM. Inside is the ESP32-P4X, the chip ESP-KVM runs on, with the same 32 MB of PSRAM and a TC358743 for the HDMI input. It already has the box, the screen and the USB port, so you need no other parts. Thank you, JetKVM, for building it and for publishing its firmware.

I tested ESP-KVM on a real Mini: the picture, Ethernet and updates over the network, keyboard and mouse, the screen and its button, the microSD slot and sound. The [Mini W](/boards/jetkvm-mini-w/) is the same hardware with Wi-Fi in place of the Ethernet, and a user runs ESP-KVM on one.

## What the image uses

- The HDMI input, through the TC358743.
- Ethernet on the Mini, the ESP32-C5 for Wi-Fi on the Mini W.
- The microSD slot, for virtual media and recordings.
- Sound over USB: the Mini appears to the target as a USB speaker, since its HDMI sound is not wired. Turn it on in Settings, Audio.
- The 240x240 screen, switched on from the first boot for the address and the status.
- The top button (SW3): a press shows the next page on the screen. Holding it turns the screen off or on.
- The bottom button (SW2): a press opens a menu on the screen, for power on over USB, Wake-on-LAN, picking the image on the card, a screenshot, a restart and more. Hold it at start-up to reset the password.
- You can give both buttons other jobs in Settings, Buttons.

## What ESP-KVM adds

JetKVM's own firmware for the Mini does not have these:

- A VNC server. TigerVNC connects to it over TLS, next to the browser console.
- Recordings, screenshots and a dashcam on the microSD card.
- Runbooks: steps that type, wait for text on the screen and press keys, by hand or on a schedule.
- Reading the text off a BIOS or console screen, for runbooks and alerts.
- Alerts to Telegram, ntfy, a webhook or a browser push.
- WireGuard next to Tailscale.
- Two-factor sign-in with an authenticator app.

## Before you flash

JetKVM's firmware only takes updates signed by JetKVM, so you install ESP-KVM over USB:

1. In JetKVM's web interface, open Settings, Advanced and turn on USB Debugging, then restart the Mini. Without it JetKVM's firmware turns the flashing port off about 2 seconds after start.
2. Unplug the Mini from the target. Connect its EXT port (Power EXT, not Computer) to your computer with a USB-C cable that carries data. The Mini takes its power from that port too.
3. Check the eFuses with `espefuse.py summary`. If Secure Boot or flash encryption is on, stop: the device will not run anything unsigned.
4. Back up the whole flash: press Back up the flash on the [flasher](/flash/), or run `esptool.py read_flash 0 0x1000000 jetkvm-mini.bin`. Keep that file: it has your device's own settings and data.
5. Flash ESP-KVM from the [flasher](/flash/). Pick JetKVM Mini or JetKVM Mini W. Then plug the Computer port into the target.

## Back to JetKVM's firmware

Connect the EXT port as above and write the backup to it with `esptool.py write_flash 0 jetkvm-mini.bin`. Without a backup, JetKVM has a recovery image for each model on its [recovery page](https://jetkvm.com/docs/advanced-usage/factory-reset-mini).

## Questions

### Can I put custom firmware on a JetKVM Mini?

Yes, over USB. JetKVM's firmware for the Mini is open source, at [github.com/jetkvm/mini](https://github.com/jetkvm/mini), and its build turns on neither Secure Boot nor flash encryption. The steps above check that on your own unit before anything is written.

### Does ESP-KVM run on the flagship JetKVM?

No. The flagship JetKVM is a Linux computer on a Rockchip RV1106, and ESP-KVM is firmware for the ESP32-P4. Of JetKVM's devices, only the Mini and the Mini W have that chip.

### What does ESP-KVM add on the Mini?

A VNC server, recordings on the microSD card, runbooks, reading text off the screen, alerts, WireGuard and two-factor sign-in. The full list is above. ATX power control and a serial console on pins need wires, and the Mini has no free pins for them.

### Can I go back to JetKVM's firmware?

Yes. Write your backup or JetKVM's recovery image to it, as described above.

## Mini and Mini W

The 2 models differ only in the network. The Mini has 100M Ethernet. The [Mini W](/boards/jetkvm-mini-w/) has an ESP32-C5 for Wi-Fi 6 on 2.4 and 5 GHz in its place.

The [comparison page](/compare/) shows ESP-KVM next to the JetKVM Mini and other KVMs.

ESP-KVM is a separate open-source project. It is not made, sold or supported by JetKVM.
