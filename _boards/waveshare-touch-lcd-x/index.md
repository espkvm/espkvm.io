---
title: Waveshare ESP32-P4-WIFI6-Touch-LCD-7/8/10.1
family: Waveshare
kind: device
status: untested
order: 170
flasher: p4-touch-lcd-x
capture: c790, c792, waveshare-19137
role: Not tested on hardware
summary: One board behind Waveshare's 7", 8" and 10.1" touch displays, with an ESP32-C6, a Raspberry Pi camera connector and the P4's high-speed USB on its own Type-C.
spec.Chip: ESP32-P4NRW32X, rev 3.x
spec.Memory: 32 MB PSRAM, 32 MB flash
spec.Network: Wi-Fi 6 (ESP32-C6 over SDIO), no Ethernet
spec.To the target: USB-C, the one marked USB OTG
spec.Flashing port: USB-C, the one marked USB TO UART
spec.Capture connector: 15-pin 1.0 mm camera connector, Raspberry Pi order
spec.microSD: yes
spec.Screen: 7" 720x1280, or 8" and 10.1" 800x1280
link.Waveshare product page: https://www.waveshare.com/esp32-p4-wifi6-touch-lcd-7-8-10.1.htm
link.Waveshare docs: https://docs.waveshare.com/ESP32-P4-WIFI6-Touch-LCD-X
link.Schematic: https://files.waveshare.com/wiki/ESP32-P4-WIFI6-Touch-LCD-X/ESP32-P4-WIFI6-Touch-LCD-X-Schematic.pdf
photo: board.webp
photo_style: product
---

Waveshare sells this as the ESP32-P4-WIFI6-Touch-LCD-7, -8 and -10.1. All 3 use one main board, the Touch-LCD-X. It carries the ESP32-P4-Core module (an ESP32-P4NRW32X with 32 MB of flash), an ESP32-C6-MINI-1U on SDIO, a microSD slot, a battery charger and a 40-pin header. It is not the [Touch-LCD-7B](/boards/waveshare-touch-lcd/), which is a different 7" board.

For ESP-KVM it has the 7B's layout: the C6, the card and the capture I2C sit on the same pins. So it gets the same image under its own name. I made it from the published schematic, and nobody has run it on this board yet. The screen stays dark for now.

## Wiring

- The Type-C marked USB TO UART is power, flashing and the log.
- The Type-C marked USB OTG is the high-speed USB that goes to the target. The board takes power from it but does not put 5 V on it, so a plain USB-C to USB-A cable works.
- The camera connector is the 15-pin 1.0 mm one, in the Raspberry Pi order, so the C790's 15-pin ribbon or Waveshare's HDMI to CSI adapter plugs straight in. The board has a place for it for each screen size, and one is fitted.
- There is no Ethernet, so the first boot opens the setup hotspot.

The docs name a rev 3.x chip, so there is only a rev 3.x image.
