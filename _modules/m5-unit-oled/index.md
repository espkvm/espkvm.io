---
title: M5Stack Unit OLED
family: M5Stack
tile_maker: M5Stack
tile_model: Unit OLED (U119)
kind: display
status: tested
order: 21
role: Status display (optional)
chip: Grove OLED
summary: A 1.3" 128x64 SH1107 panel with a Grove cable. On the M5Stack Unit PoE-P4 plug it into the Grove port and pick "SH1107 128x64" in Settings.
boards: m5-poe-p4
spec.Controller: SH1107, 128x64, I2C at 0x3C
spec.Connector: Grove (HY2.0-4P), cable in the box
spec.Setting: Settings → Display → "SH1107 128x64"
link.M5Stack docs: https://docs.m5stack.com/en/unit/oled
photo: module.webp
photo_style: product
---

This one has the same Grove plug as the Mini OLED and a 1.3" panel with nearly 3 times the pixels, so the status pages show whole lines without scrolling them. It needs firmware 0.61.0 or newer.

The SH1107 treats this panel as 64 pixels wide and 128 tall, so the firmware turns the picture as it sends it. You do not have to set anything for that. If the panel sits the other way up in your enclosure, turn on "Upside down".

On the M5Stack Unit PoE-P4 the Grove port is an I2C bus of its own and the firmware already knows its pins. On another board, wire it to the capture board's I2C bus, or set 2 pins as OLED SDA and OLED SCL under Settings → Display.

I have run it on the M5Stack Unit PoE-P4.
