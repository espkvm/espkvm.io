---
title: Waveshare ESP32-P4-WIFI6-DB-POE-ETH
family: Waveshare
kind: device
status: untested
order: 166
role: Not tested on hardware
summary: The ESP32-P4-WIFI6-POE-ETH with a dual-band ESP32-C5 and a rev 3.x chip. PoE, Ethernet and 5 GHz Wi-Fi.
flasher: p4-poe-db
capture: c790, c792
spec.Chip: ESP32-P4NRW32X, rev 3.x
spec.Memory: 32 MB PSRAM, 32 MB flash
spec.Network: 100M Ethernet with 802.3af PoE, dual-band Wi-Fi 6 (ESP32-C5)
spec.To the target: USB-A
spec.Flashing port: USB-C
spec.Capture connector: 22-pin 0.5 mm camera connector (Pi 5 kind)
spec.microSD: yes
link.Waveshare docs and schematic: https://github.com/waveshareteam/ESP32-P4-WIFI6-DB-POE-ETH
photo: board.jpg
photo_style: product
---

The [ESP32-P4-WIFI6-POE-ETH](/boards/p4-poe/) with an ESP32-C5 in place of the C6. Its schematic has the PoE board's Ethernet, microSD, USB-A and 40-pin header on the same pins, so the image is the PoE board's rev 3.x one with the Wi-Fi chip changed.

## Which board do I have?

The 2 boards look almost the same, and each needs its own image:

- **This board** says `ESP32-P4-WIFI6-DB-POE-ETH` on the silkscreen. Its camera connector is the narrow 22-pin one. Image: `p4-poe-db`.
- **The [PoE board](/boards/p4-poe/)** says `ESP32-P4-WIFI6-POE-ETH`, with no `DB`. Its camera connector is the wide 15-pin one. Image: `p4-poe` or `p4-poe-rev3`.

When the Wi-Fi chip is not the one the image expects, the console says so in the network pill, under Wi-Fi chip, and names the image to install.

## Wiring

The C790's 22-pin ribbon fits the camera connector. As on the PoE board, on PoE the USB cable to the target needs its 5 V wire cut, or the target's port and the PoE supply drive the same 5 V line.
