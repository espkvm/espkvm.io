---
title: SparkFun IoT RedBoard ESP32-P4 (PoE)
family: SparkFun
kind: device
status: untested
order: 165
role: Not tested on hardware
summary: An Arduino Uno-shaped board with a rev 3.x chip, 100M Ethernet and 802.3af PoE.
flasher: sparkfun-p4-poe
capture: c790, c792
spec.Chip: ESP32-P4NRW32X, rev 3.x
spec.Memory: 32 MB PSRAM, 16 MB flash
spec.Size: 69 x 53 mm (Arduino Uno)
spec.Network: 100M Ethernet (TI DP83825I), 802.3af PoE
spec.To the target: USB-C, the one marked OTG
spec.Flashing port: USB-C, the one marked Serial/JTAG
spec.Capture connector: 22-pin 0.5 mm camera connector (Pi 5 kind)
spec.microSD: yes
link.SparkFun product page: https://www.sparkfun.com/sparkfun-iot-redboard-esp32-p4-poe.html
link.SparkFun documentation: https://docs.sparkfun.com/SparkFun_IoT_RedBoard-ESP32-P4/
link.Schematic and KiCad files: https://github.com/sparkfun/SparkFun_IoT_RedBoard-ESP32-P4
photo: board.webp
photo_style: product
---

SparkFun publish the whole design in KiCad, so I read every pin here off the schematic. The camera connector is wired in the Pi 5 order, so a C790 plugs in with its 22-pin ribbon.

## Wiring

- The Type-C marked Serial/JTAG is power, flashing and the log.
- The Type-C marked OTG is the high-speed USB that goes to the target.
- The Ethernet PHY has no clock of its own. The chip makes the 50 MHz and the board loops it back, and the image is set up for that.
- The capture chip's I2C is on the Qwiic port's pins, SDA 26 and SCL 27. A Qwiic sensor can share it.
- The BOOT button is also an Ethernet line, as on the Waveshare boards. Don't press it while the network is up.

I built the image from the schematic and have not run it on this board yet.
