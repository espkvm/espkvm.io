---
title: Waveshare ESP32-P4-WIFI6-Touch-LCD-XC
family: Waveshare
kind: device
status: untested
order: 169
flasher: p4-touch-lcd-xc
capture: c790, c792, waveshare-19137
role: Not tested on hardware
summary: A round 3.4" or 4" touch display board with an ESP32-C6, a Raspberry Pi camera connector and a USB-A socket on the P4's high-speed USB.
spec.Chip: ESP32-P4NRW32X, rev 3.x
spec.Memory: 32 MB PSRAM, 32 MB flash
spec.Network: Wi-Fi 6 (ESP32-C6 over SDIO), no Ethernet
spec.To the target: USB-A, marked USB-OTG (A-to-A cable, 5 V wire cut)
spec.Flashing port: USB-C, the one marked USB TO UART
spec.Capture connector: 15-pin 1.0 mm camera connector, Raspberry Pi order
spec.microSD: yes
spec.Screen: round, 3.4" 800x800 (3.4C) or 4" 720x720 (4C)
link.Waveshare product page: https://www.waveshare.com/esp32-p4-wifi6-touch-lcd-3.4c.htm
link.Waveshare docs: https://docs.waveshare.com/ESP32-P4-WIFI6-Touch-LCD-XC
link.Schematic: https://files.waveshare.com/wiki/ESP32-P4-WIFI6-Touch-LCD-XC/ESP32-P4-WIFI6-Touch-LCD-XC-Schematic.pdf
photo: board.webp
photo_style: product
---

This is Waveshare's round touch display board. It comes as the 3.4C (800x800) and the 4C (720x720), on one main board. It has an ESP32-P4NRW32X, 32 MB of flash, an ESP32-C6-MINI-1 on SDIO, a microSD slot and a 40-pin header.

For ESP-KVM it has the same layout as the [Touch-LCD-7B](/boards/waveshare-touch-lcd/): the C6, the card and the capture I2C sit on the same pins. So it gets the same image under its own name. I made it from the published schematic, and nobody has run it on this board yet. The screen stays dark for now.

## Wiring

- The Type-C marked USB TO UART is power, flashing and the log.
- The P4's high-speed USB is the Type-A socket marked USB-OTG. The board puts 5 V on that socket through a load switch, so connect the target with an A-to-A cable with the 5 V wire cut.
- The camera connector is the 15-pin 1.0 mm one, in the Raspberry Pi order, so the C790's 15-pin ribbon or Waveshare's HDMI to CSI adapter plugs straight in.
- There is no Ethernet, so the first boot opens the setup hotspot.

The docs and the product page name a rev 3.x chip, and Waveshare's own firmware for it is built for rev 3.x, so there is only a rev 3.x image.
