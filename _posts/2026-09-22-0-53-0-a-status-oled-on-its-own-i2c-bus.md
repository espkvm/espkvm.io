---
title: 0.53.0 - The status OLED can sit on its own I2C bus, for the M5Stack Mini OLED
description: The status OLED always shared the capture chip's I2C bus. On the M5Stack Unit PoE-P4 you plug an OLED into the Grove port, which is a separate bus, so now the OLED can have a bus of its own. Plus 2 fixes found with a unit on the desk.
tags: display, hardware, console
date: 2026-09-22 20:00
image: /assets/blog/0-53-0-a-status-oled-on-its-own-i2c-bus/m5-mini-oled.webp
image_alt: The M5Stack Mini OLED Unit, a 0.42-inch 72x40 panel with a Grove connector.
---

ESP-KVM can drive a small OLED that shows the device's address, the link, the capture and its health. Until now you could connect that OLED only to the I2C bus the capture chip is on. I chose that because the panel then needs no extra pins, no soldering and no setting, on every board.

The M5Stack Unit PoE-P4 is different. Its capture bus goes to the add-on through a level shifter, and the socket you would plug a panel into is the Grove port. That is a second I2C bus, with SDA on GPIO 53 and SCL on 54. M5Stack sell a 0.42&Prime; 72&times;40 OLED that fits it with only a cable.

So an OLED can now have a bus of its own. There are 2 new settings under Display, OLED SDA and OLED SCL, and on the M5Stack firmware they are already set to the Grove pins. If you leave them at None, nothing changes and the device looks for the panel on the capture bus, as before. The panel itself is in the list as "SSD1315 72x40".

I have not had that panel in front of me yet. The firmware already supported the size, which has the same 28-column offset as the SSD1306 version, so only the bus is new here.

## Two things a unit on the desk found

**The USB icon was grey until you took control.** The device tells the console whether the computer sees the keyboard, but it sent that only to the console holding control. A second browser tab, or a tab you had only opened to look, showed the icon grey with "no power on the target's port". That is the worst of the 3 things the icon can mean, and it was not true. The device now sends it to every open console.

**A refresh rate that was never real.** On the Unit PoE-P4 the console said the input was `1920x1080p15` for a 60 Hz source. The firmware works the rate out from what the capture chip calls its pixel clock, and on this chip that register holds something else. It reads the same 4 bytes whatever is on the wire, with a mode, without one, and with the cable out. They look like a firmware date. The console now shows the rate as unknown, and I am still looking for the register that says what the input is doing.
