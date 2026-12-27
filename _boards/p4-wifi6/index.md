---
title: Waveshare ESP32-P4-WIFI6
family: Waveshare
kind: device
status: tested
order: 60
role: The device, wireless only
summary: The PoE board without the wired port, so you reach it only over Wi-Fi. Capture and USB are confirmed.
description: A narrow ESP32-P4 board with Wi-Fi 6 and no Ethernet. HDMI capture, USB keyboard and mouse work on it with ESP-KVM.
flasher: p4-wifi6
capture: c790, c792, waveshare-19137
spec.Chip: ESP32-P4, rev 1.x or rev 3.x (an image for each)
spec.Memory: 32 MB PSRAM, 32 MB flash
spec.Size: 71 x 21 mm
spec.Network: Wi-Fi 6 (ESP32-C6) only
spec.Capture connector: 15-pin Raspberry Pi camera connector
spec.microSD: yes
link.Waveshare product page: https://www.waveshare.com/esp32-p4-wifi6.htm
link.AliExpress: https://s.click.aliexpress.com/e/_c40VqsqM
spec.To the target: USB OTG on an MX1.25 4-pin header
spec.Flashing port: USB-C
photo: board.webp
photo_style: product
---

[@nwomn](https://github.com/nwomn) contributed this board and has one. Capture through the C790 and the USB keyboard and mouse work, and the expansion header is checked against the board.

The ESP32-P4-WIFI6-M is the same board with the 2 x 20 pin headers soldered on. Waveshare lists it on the same product page with the same features, so the same image should run on it. Nobody has told me about one yet.

## Wiring

- USB OTG is on an **MX1.25 4-pin header**, so the target needs an MX1.25 to USB-A cable.

## Wi-Fi

Wi-Fi is the only link it has, and it used to stall. The board pulls its SDIO lines up through 51k where Espressif ask for 10k, and because of that the co-processor's data-ready interrupt got lost. Since 0.41.1 the firmware turns on the chip's own pull-ups for this board, and Wi-Fi holds. One tester has checked this on one board. If yours behaves differently, write in [#27](https://github.com/espkvm/espkvm/issues/27).
