---
title: Waveshare ESP32-P4-WIFI6-Touch-LCD-7B
family: Waveshare
kind: device
status: untested
order: 167
flasher: p4-touch-lcd-7b
capture: c790, c792, waveshare-19137
role: Not tested on hardware
summary: A 7" MIPI-DSI touch display board with an ESP32-C6, a Raspberry Pi camera connector and a USB-A socket on the P4's high-speed USB.
spec.Chip: ESP32-P4, rev 1.x or rev 3.x (an image for each)
spec.Memory: 32 MB PSRAM, 32 MB flash
spec.Network: Wi-Fi 6 (ESP32-C6 over SDIO), no Ethernet
spec.To the target: USB-A (A-to-A cable, 5 V wire cut)
spec.Flashing port: USB-C, the one marked UART
spec.Capture connector: 15-pin 1.0 mm camera connector, Raspberry Pi order
spec.microSD: yes
spec.Size: 164 x 97 mm
link.Waveshare product page: https://www.waveshare.com/esp32-p4-wifi6-touch-lcd-7b.htm
link.AliExpress: https://s.click.aliexpress.com/e/_c2JZ0PO0
link.Waveshare docs: https://docs.waveshare.com/ESP32-P4-WIFI6-Touch-LCD-7B
link.Schematic: https://files.waveshare.com/wiki/ESP32-P4-WIFI6-Touch-LCD-7B/ESP32-P4-WIFI6-Touch-LCD-7B.pdf
photo: board.webp
photo_style: product
---

This is a 7" 1024x600 touch display board in Waveshare's ESP32-P4-WIFI6-Touch-LCD line. It carries Waveshare's ESP32-P4-Core module (with 32 MB of flash), an ESP32-C6-MINI-1 on SDIO and a microSD slot. The 7B-C is the same board sold with an OV5647 camera.

For ESP-KVM it is the [ESP32-P4-WIFI6](/boards/p4-wifi6/) with a screen. The C6, the card and the capture I2C sit on the same pins, so it gets the WIFI6's image under its own name. I made it from the published schematic, and nobody has run it on this board yet. The screen stays dark for now.

## Wiring


- The Type-C marked UART is power, flashing and the log.
- The P4's high-speed USB is the Type-A socket marked USB-OTG. The board puts 5 V on that socket through a load switch, so connect the target with an A-to-A cable with the 5 V wire cut, as on the NANO.
- The camera connector is the 15-pin 1.0 mm one, in the Raspberry Pi order, so the C790's 15-pin ribbon or Waveshare's HDMI to CSI adapter plugs straight in.
- There is no Ethernet, so the first boot opens the setup hotspot.

The 3.5", 4.3" and 5" boards in the line have a 15-pin 0.5 mm camera connector, so a Pi ribbon does not fit. The [4B](/boards/waveshare-touch-lcd-4b/), the round [XC](/boards/waveshare-touch-lcd-xc/) and the [7/8/10.1](/boards/waveshare-touch-lcd-x/) have their own images.

Waveshare's shop and docs name a rev 3.x chip, but the product photo shows a rev 1.x one, so there is an image for each.

The screen comes with the board. If you do not need it, the [ESP32-P4-WIFI6](/boards/p4-wifi6/) has the same layout without a screen.
