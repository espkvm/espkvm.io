---
title: Waveshare ESP32-P4-ETH
family: Waveshare
kind: device
status: tested
order: 10
role: The board I built ESP-KVM on
summary: ESP32-P4 with 100M Ethernet, a 22-pin camera connector, USB OTG and a microSD slot.
flasher: p4-eth
capture: c790, c792, waveshare-19137
spec.Chip: ESP32-P4, rev 1.x or rev 3.x (an image for each)
spec.Memory: 32 MB PSRAM, 32 MB flash
spec.Size: 78 x 21 mm
spec.Network: 100M Ethernet, PoE with an add-on module (in the ESP32-P4-POE-ETH kits)
spec.To the target: USB 2.0 OTG on an MX1.25 connector
spec.Flashing port: USB-C
spec.Capture connector: 22-pin 0.5 mm camera connector (the Pi 5 / Zero kind)
spec.microSD: yes
link.Waveshare product page: https://www.waveshare.com/esp32-p4-eth.htm
link.AliExpress: https://s.click.aliexpress.com/e/_c4NuC4rA
spec.Measured: 1080p MJPEG 20 fps; 720p 45 fps
photo: board.webp
photo_style: product
---

I wrote ESP-KVM on this board. Its image is the default one, and the flasher lists it first. It has Ethernet only, no Wi-Fi.

## Wiring

- The USB-C port is for flashing and the log, through a CH343 bridge. Do not connect the target to it.
- The USB 2.0 OTG that goes to the target is on the **MX1.25** connector, so you need an MX1.25 to USB-A cable.
- The target's 5 V comes back through that cable, so pulling it at the target's end restarts the KVM.
- The camera connector is the narrow **22-pin** one. The C790 has a 22-pin connector on its back and a 22-pin ribbon in the box, so they join directly. A capture board with only the wide 15-pin connector, like Waveshare's adapter, needs a 15-to-22-pin ribbon (sold as a Raspberry Pi 5 camera cable).

## Measured

MJPEG at quality 70, rev 1.3 chip:

| Mode | fps | Bitrate |
|---|---|---|
| 1920x1080 | 20 | 17.5 Mbit/s |
| 1280x720 | 45.5 | 16.8 Mbit/s |
| 1024x768 | 56 | 17.6 Mbit/s |

A still screen costs nothing, since the device skips unchanged frames. H.264 on this chip runs at 8 fps at 1080p when most of the screen moves and about 12 on a still desktop (0.99.4). At 720p it is 12 and 23. An idle desktop takes 170 kbit/s in H.264 against 8.5 Mbit/s in MJPEG, so use H.264 on a slow link and MJPEG for a smoother picture. A rev 3.x chip does 25-27 fps at 1080p.

The delay from mouse to picture (0.99.3, 2026-12-16):

| Mode | MJPEG | H.264 |
|---|---|---|
| 1920x1080 | about 180 ms | about 300 ms |
| 1280x720 | about 115 ms | about 160 ms |

## Good to know

- The BOOT button (GPIO 35) is also an Ethernet pin, so the device reads it once, early in start-up. To reset the password, press reset, release it, then hold BOOT.
- The microSD writes at 40 MHz because the slot's power comes from the chip's LDO 4.
- Waveshare sells it with either revision, and the product code does not tell you which. Look for `chip revision:` in the boot log.

The firmware can also run on another ESP32-P4 board with Ethernet and the same camera connector. You set the pins in [menuconfig](https://github.com/espkvm/espkvm/blob/main/docs/PORTING.md) and do not have to change the code.
