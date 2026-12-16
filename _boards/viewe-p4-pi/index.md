---
title: VIEWE ESP32-P4-Pi
kind: device
status: untested
order: 150
role: Not tested on hardware
summary: A Raspberry-Pi-shaped carrier for VIEWE's P4 module, with Ethernet, an ESP32-C6 and microSD.
flasher: viewe-p4-pi
capture: c790, c792, waveshare-19137
spec.Chip: ESP32-P4, rev 1.x
spec.Memory: 32 MB PSRAM, 16 MB flash
spec.Size: 85 x 56 mm
spec.Network: 100M Ethernet, Wi-Fi 6 (ESP32-C6)
spec.To the target: USB-C, the OTG-HS one
spec.Flashing port: USB-C, the one marked UART
spec.Capture connector: 15-pin Raspberry Pi camera connector
spec.microSD: yes
link.VIEWE documentation: https://github.com/VIEWESMART/ESP32-P4-Pi
photo: board.webp
photo_style: product
---

VIEWE publishes the schematics of both the carrier and the module, so I could read every pin, even the C6's SDIO lines. All of them match the firmware's defaults.

## Wiring

- The Type-C marked UART is power, flashing and the log.
- The other Type-C is the OTG-HS that goes to the target, so you need a C-to-A cable.
- The Type-A socket is a host port the KVM does not use. VIEWE's README puts the high-speed USB on the Type-A, but their own schematic has it on the USB-C. The firmware follows the schematic.
- PoE is only half wired. The Ethernet jack's centre taps reach a 4-pin header, but the module's 5 V has to go back in through the expansion header.

I built the image from the schematic and have not run it on this board yet.

Its 40-pin header has the Raspberry Pi layout, with the capture chip's I2C bus on pins 3 and 5, so a "DS3231 for Pi" clock module should plug straight onto pins 1-9. I read this from the vendor pinout and have not tried it on this board.
