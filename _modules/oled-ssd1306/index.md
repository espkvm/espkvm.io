---
title: I2C OLED - SSD1306 / SH1106 / SSD1315
tile_maker: I2C OLED
tile_model: SSD1306 / SH1106 / SSD1315
kind: display
status: tested
order: 10
role: Status display (optional)
chip: I2C OLED
summary: A one-colour OLED on 4 wires, from 0.96" 128x64 down to 0.49" 64x32. It sits on the capture chip's I2C bus and needs no pins of its own.
spec.Controller: SSD1306, SH1106, SSD1315
spec.Sizes: SSD1306 128x64, 128x32, 96x16, 72x40, 64x48, 64x32; SH1106 128x64, 128x32, 96x16, 64x48; SSD1315 128x64, 72x40
spec.Wiring: VCC to 3V3, GND, SDA and SCL to the capture board's I2C bus
spec.Setting: Settings → Display
photo: module.jpg
photo_style: product
---

The device shows its address, link, capture status and health on a few pages. A shorter panel shows fewer lines, but always the address. A line that does not fit scrolls one character at a time.

## Good to know

- These controllers cannot tell the firmware how big the glass is. In Settings → Display, pick your panel by controller and size from one list.
- In hotspot mode it switches between a QR code with the network and its password, and the same as text. Panels too short for a readable code show only the text.
- If your panel is mounted upside down, you can turn the picture over in the settings. The change applies at once.
- You can also put it on 2 pins of its own, away from the capture bus. Set them as OLED SDA and OLED SCL.
