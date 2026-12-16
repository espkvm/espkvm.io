---
title: SparkFun IoT RedBoard ESP32-P4 (Wi-Fi)
family: SparkFun
kind: device
status: untested
order: 166
role: Not tested on hardware
summary: The RedBoard with a dual-band ESP32-C5 in place of Ethernet. Wi-Fi only.
flasher: sparkfun-p4-wifi
capture: c790, c792
spec.Chip: ESP32-P4NRW32X, rev 3.x
spec.Memory: 32 MB PSRAM, 16 MB flash
spec.Size: 69 x 53 mm (Arduino Uno)
spec.Network: dual-band Wi-Fi 6 (ESP32-C5) only
spec.To the target: USB-C, the one marked OTG
spec.Flashing port: USB-C, the one marked Serial/JTAG
spec.Capture connector: 22-pin 0.5 mm camera connector (Pi 5 kind)
spec.microSD: yes
link.SparkFun product page: https://www.sparkfun.com/sparkfun-iot-redboard-esp32-p4-esp32-c5-wifi-ble.html
link.SparkFun documentation: https://docs.sparkfun.com/SparkFun_IoT_RedBoard-ESP32-P4/
link.Schematic and KiCad files: https://github.com/sparkfun/SparkFun_IoT_RedBoard-ESP32-P4
photo: board.webp
photo_style: product
---

This is the same board as the [PoE model](/boards/sparkfun-p4-poe/), with an ESP32-C5 module for Wi-Fi and no Ethernet. I read every pin off SparkFun's KiCad files, and the C790 plugs in with its 22-pin ribbon.

## Wiring

- The Type-C marked Serial/JTAG is power, flashing and the log.
- The Type-C marked OTG is the high-speed USB that goes to the target.
- The first start opens the setup hotspot, as on any Wi-Fi-only board.
- The C5 has its own RESET and BOOT buttons. Leave them alone, because the device resets the C5 itself.

I built the image from the schematic and have not run it on this board yet.
