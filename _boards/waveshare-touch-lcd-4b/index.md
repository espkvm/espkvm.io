---
title: Waveshare ESP32-P4-WIFI6-Touch-LCD-4B
family: Waveshare
kind: device
status: untested
order: 168
role: Not tested on hardware
summary: A 4" 720x720 touch display board for an 86 wall box, with an ESP32-C6, a Raspberry Pi camera connector and the P4's high-speed USB on its own Type-C.
flasher: p4-touch-lcd-4b
capture: c790, c792, waveshare-19137
spec.Chip: ESP32-P4NRW32, rev 1.x (an image for rev 3.x too)
spec.Memory: 32 MB PSRAM, 16 MB flash
spec.Network: Wi-Fi 6 (ESP32-C6 over SDIO); Ethernet PHY with its pairs on the pin header
spec.To the target: USB-C, the one marked USB-OTG
spec.Flashing port: USB-C, the one marked USB TO UART
spec.Capture connector: 15-pin 1.0 mm camera connector, Raspberry Pi order
spec.microSD: yes
link.Waveshare product page: https://www.waveshare.com/esp32-p4-wifi6-touch-lcd-4b.htm
link.Waveshare docs: https://docs.waveshare.com/ESP32-P4-WIFI6-Touch-LCD-4B
link.Schematic: https://files.waveshare.com/wiki/ESP32-P4-WIFI6-Touch-LCD-4B/ESP32-P4-WIFI6-Touch-LCD-4B.pdf
photo: board.webp
photo_style: product
---

This is a 4" 720x720 touch display board, the panel half of Waveshare's ESP32-P4-86-Panel-ETH-2RO. It carries the ESP32-P4-Core module (an ESP32-P4NRW32, 16 MB of flash), an ESP32-C6-MINI-1U on SDIO, a microSD slot and an IP101 Ethernet PHY.

It has the same layout as the [Module-DEV-KIT](/boards/p4-module-devkit/), so it gets the same image under its own name. I made it from the published schematic, and nobody has run it on this board yet. The screen stays dark for now.

## Wiring


- The Type-C marked USB TO UART is power, flashing and the log.
- The Type-C marked USB-OTG is the high-speed USB that goes to the target.
- The camera connector is the 15-pin 1.0 mm one, in the Raspberry Pi order, so the C790's 15-pin ribbon or Waveshare's HDMI to CSI adapter plugs straight in.
- The Ethernet pairs come out on the pin header as T+, T-, R+ and R-, for the wall-box base board. There is no RJ45, so without a jack with magnetics wired to them the device runs on Wi-Fi, and the first boot opens the setup hotspot.

The docs name a rev 1.x chip. Waveshare has moved its other P4 boards to rev 3.x without a new product code, so there is an image for each. The flasher asks which chip the board has, and its Check my board button reads it off the chip.

The screen comes with the board. If you do not need it, the [Module-DEV-KIT](/boards/p4-module-devkit/) has the same layout with an RJ45 and no screen.
