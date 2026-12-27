---
title: M5Stack Unit Glass2
family: M5Stack
tile_maker: M5Stack
tile_model: Unit Glass2
kind: display
status: untested
order: 22
role: Status display (optional)
chip: Grove OLED
summary: A 1.51" transparent 128x64 OLED (SSD1309) with 2 Grove ports. Pick "SSD1309 128x64" in Settings.
description: The M5Stack Unit Glass2 as a status display for ESP-KVM: a 1.51" see-through OLED, 128x64, that plugs into the Grove port of the Unit PoE-P4.
spec.Controller: SSD1309, 128x64, I2C at 0x3C (0x3D by a solder pad)
spec.Connector: two Grove (HY2.0-4P), linked, so the bus passes on
spec.Setting: Settings → Display → "SSD1309 128x64"
spec.Firmware: 0.61.0 or newer
link.M5Stack docs: https://docs.m5stack.com/en/unit/Glass2%20Unit
link.AliExpress: https://s.click.aliexpress.com/e/_c2wvSerW
photo: module.webp
photo_style: product
---

The panel is see-through and shows blue. The SSD1309 takes the same commands as the SSD1306, so the same code drives both.

The controller drives 128x64 pixels but the glass shows 128x56, so the top or bottom row of the status pages may sit just outside the transparent part.

On the M5Stack Unit PoE-P4 it plugs into the Grove port. On another board, wire it to the capture board's I2C bus, or set 2 pins as OLED SDA and OLED SCL under Settings → Display.

This page is about the Glass2. ESP-KVM does not support the first Unit Glass, which has a small microcontroller in front of its panel with its own protocol.

I have not tried a Glass2 yet.
