---
title: Guition ESP32-P4-M3-Dev
kind: device
status: tested
order: 40
role: The device, community-tested
summary: A display board that also carries Ethernet and an ESP32-C6. The capture ribbon goes into J3.
flasher: p4-guition
capture: c790, c792, waveshare-19137
spec.Chip: ESP32-P4, rev 1.x or rev 3.x (an image for each)
spec.Memory: 32 MB PSRAM, 16 MB flash
spec.Size: 92 x 62 mm
spec.Network: 100M Ethernet, Wi-Fi 6 (ESP32-C6)
spec.microSD: yes, pins not confirmed on hardware yet
spec.To the target: USB-C, the OTG-HS one
spec.Flashing port: USB-C, the one that is not OTG-HS
spec.Capture connector: camera connector J3
link.AliExpress: https://s.click.aliexpress.com/e/_c3ajA06c
photo: board.webp
photo_style: product
---

This is a 4.3" MIPI-DSI touch display board, but the KVM does not use the display. A contributor confirmed capture, USB and Ethernet on pre-3.0 silicon.

## Wiring

- The target goes on the **OTG-HS** USB-C port. Do not connect it to the other one.
- Plug the capture board's ribbon into **J3**, and leave J2 alone ([#61](https://github.com/espkvm/espkvm/issues/61)). With nothing in J3, the only chip the firmware finds on the capture bus is the board's own audio codec, and it says so.
