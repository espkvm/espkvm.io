---
title: Waveshare ESP32-P4-NANO
family: Waveshare
kind: device
status: tested
order: 30
role: The device, community-tested
summary: A small board with Ethernet and an ESP32-C6. Capture, USB and Ethernet are confirmed on both chip revisions.
flasher: p4-nano
capture: c790, c792, waveshare-19137
spec.Chip: ESP32-P4, rev 1.x or rev 3.x (an image for each)
spec.Memory: 32 MB PSRAM, 16 MB flash
spec.Size: 50 x 50 mm
spec.Network: 100M Ethernet, PoE with the add-on PoE module (in kits B, C and D), Wi-Fi 6 (ESP32-C6)
spec.microSD: yes, pins not confirmed on hardware yet
spec.To the target: USB-A (A-to-A cable, 5 V wire cut)
spec.Flashing port: USB-C
spec.Capture connector: 15-pin Raspberry Pi camera connector
link.Waveshare product page: https://www.waveshare.com/esp32-p4-nano.htm
link.AliExpress: https://s.click.aliexpress.com/e/_c4p5F1UM
photo: board.jpg
photo_style: product
---

It has the same IP101 Ethernet and onboard ESP32-C6 as the bigger Waveshare boards. Contributors confirmed capture, USB and Ethernet on both silicon revisions, and Wi-Fi on rev 3.1.

## Wiring

- The OTG port is a USB-A socket that supplies its own 5 V.
- So connect the target with an **A-to-A cable with the 5 V wire cut**. A plain A-to-A cable joins 2 separate 5 V supplies.

Waveshare ships it with either chip revision under one product code. Check `chip revision:` in the boot log and pick the image to match.
