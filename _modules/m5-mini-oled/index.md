---
title: M5Stack Mini OLED Unit
family: M5Stack
kind: display
status: tested
order: 20
role: Status display (optional)
chip: Grove OLED
summary: A 0.42" 72x40 SSD1315 panel with a Grove cable. On the M5Stack Unit PoE-P4 you plug it in, with no soldering and no settings.
boards: m5-poe-p4
spec.Controller: SSD1315, 72x40
spec.Connector: Grove (HY2.0-4P), cable in the box
spec.Setting: Settings → Display
link.AliExpress: https://s.click.aliexpress.com/e/_c2xfUAtK
photo: module.webp
photo_style: product
---

The Grove port on the M5Stack Unit PoE-P4 is an I2C bus of its own, and the firmware for that board already knows its pins. You can use the panel on any other board too. Wire it to 2 free pins of the board and set them as OLED SDA and OLED SCL under Settings → Display.

It fits 12 characters to a line and 4 lines under the heading. The address, the link, the picture's size and the health figures take turns, one screen at a time.
