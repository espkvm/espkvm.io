---
title: Waveshare ESP32-P4-WIFI6-DEV-KIT
family: Waveshare
kind: device
status: tested
order: 65
role: The device, community-tested, PoE
summary: Ethernet with PoE and Wi-Fi 6 on one board. H.264 at about 23 fps on the v1.2 board with a rev 3.1 chip.
flasher: p4-wifi6-devkit
capture: c790, c792, waveshare-19137
spec.Chip: ESP32-P4, rev 1.x or rev 3.x (an image for each); v1.2 boards carry rev 3.1
spec.Memory: 32 MB PSRAM, 16 MB flash
spec.Size: 85 x 56.5 mm
spec.Network: 100M Ethernet, PoE with an add-on module (not in the kits), Wi-Fi 6 (ESP32-C6)
spec.To the target: USB-A port 1 (jumper; A-to-A cable, 5 V wire cut)
spec.Flashing port: USB-C
spec.Capture connector: 15-pin Raspberry Pi camera connector
spec.microSD: yes
spec.Measured: H.264 at about 23 fps (rev 3.1)
link.Waveshare product page: https://www.waveshare.com/esp32-p4-wifi6-dev-kit.htm
link.AliExpress: https://s.click.aliexpress.com/e/_c4njobsU
link.Waveshare FAQ: https://docs.waveshare.com/ESP32-P4-WIFI6-DEV-KIT/FAQ
photo: board.webp
photo_style: product
---

It has a 100M Ethernet jack that takes PoE with an add-on module, plus the ESP32-C6. The pins are the same as on the other Waveshare boards, so the build is almost the stock one.

[@brooklyn5w4g](https://github.com/brooklyn5w4g) confirmed it on a v1.2 board with a rev 3.1 chip, using the rev 3.x image: H.264 at about 23 fps.

## Wiring

A jumper switches the P4's USB between USB-A **port 1**, wired straight to the chip, and a hub on ports 2-4. The target goes on port 1, with an A-to-A cable. The board supplies 5 V on every USB-A socket, so that cable needs its **5 V wire cut**. Waveshare swapped the jumper's labels between board versions:

| Board version | Jumper for port 1 |
|---|---|
| v1.1 (chip rev 1.3) | DEVICE |
| v1.2 (chip rev 3.1) | HOST |

## Good to know

- Check the chip revision before flashing. A v1.2 board needs the rev 3.x image.
- The one person who reported so far could not connect with the browser flasher. If it fails for you too, hold BOOT while clicking Install, and tell me which USB port you used.
