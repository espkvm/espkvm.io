---
title: Waveshare ESP32-P4-Module-DEV-KIT
family: Waveshare
kind: device
status: tested
order: 120
role: The device, community-tested
summary: The P4, an ESP32-C6 and flash in one module, on a carrier with Ethernet and a card slot.
flasher: p4-module-devkit
capture: c790, c792, waveshare-19137
spec.Chip: ESP32-P4, rev 1.x or rev 3.x (an image for each)
spec.Memory: 32 MB PSRAM, 16 MB flash
spec.Size: 85 x 56 mm
spec.Network: 100M Ethernet, PoE with an add-on module (not included), Wi-Fi 6 (ESP32-C6)
spec.To the target: USB-A (jumper; A-to-A cable, 5 V wire cut)
spec.Flashing port: USB-C
spec.Capture connector: 15-pin Raspberry Pi camera connector
spec.microSD: yes
link.Waveshare product page: https://www.waveshare.com/esp32-p4-module-dev-kit.htm
photo: board.webp
photo_style: product
---

The P4, the ESP32-C6 and 16 MB of flash sit under one shield, on a carrier with 100M Ethernet, a card slot, a 2x20 header and 4 USB-A sockets. Every pin the KVM touches is one already in use, and a C790 ribbon plugs straight in. The -A, -B and -C kits are the same board with a different screen in the box.

## Wiring

- A jumper switches the OTG-HS between one Type-A socket and an internal hub. Set it to the socket for the KVM.
- That socket supplies its own 5 V, so connect it to the target with an **A-to-A cable with the 5 V wire cut**.

Its 40-pin header has the Raspberry Pi layout, with the capture chip's I2C bus on pins 3 and 5, so a "DS3231 for Pi" clock module should plug straight onto pins 1-9. I read this from the vendor pinout and have not tried it on this board.
