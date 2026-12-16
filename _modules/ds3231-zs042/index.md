---
title: DS3231 module - ZS-042
tile_maker: DS3231
tile_model: ZS-042
kind: clock
status: tested
order: 20
role: Clock (optional)
chip: DS3231
summary: The common blue board with a CR2032 holder on the back. It takes 4 wires to the capture board's I2C bus.
description: A DS3231 clock on the common blue ZS-042 board keeps ESP-KVM's time through a power cut. It takes 4 wires to the capture board's I2C bus, and the device finds it by itself.
spec.Chip: DS3231SN at 0x68, plus a 24C32 memory chip at 0x57
spec.Wiring: VCC to 3V3, GND, SDA and SCL to the capture board's I2C bus
spec.Battery: CR2032 or LIR2032
spec.Setting: found by itself; Settings → System → Clock
photo: module.jpg
photo_style: product
---

The 24C32 memory chip has a different address, and ESP-KVM does not use it. The pins on the far side pass the bus on, so you can connect a status OLED to the same wires.

## Good to know

- **Power it from 3V3 and never from 5V.** Its pull-ups go to its own VCC, so 5V there puts 5V on the ESP32-P4's pins.
- **The battery.** Most of these boards charge the cell through a diode and a resistor. If you use a plain CR2032, take that diode off. Or fit a rechargeable LIR2032.
- I run a DS3231 chip on my device, but I have not tried this exact board.
