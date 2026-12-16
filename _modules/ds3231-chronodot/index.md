---
title: ChronoDot v2
tile_maker: Macetech
tile_model: ChronoDot v2
kind: clock
status: tested
order: 30
role: Clock (optional)
chip: DS3231SN
summary: Macetech's round DS3231SN board with a CR1632 holder. It has no charging circuit, so you can use a plain cell.
description: Macetech's round ChronoDot v2 with a DS3231SN keeps ESP-KVM's time through a power cut. It has a CR1632 holder and no charging circuit, so you can use a plain cell.
spec.Chip: DS3231SN, at 0x68
spec.Wiring: VCC to 3V3, GND, SDA and SCL to the capture board's I2C bus
spec.Battery: CR1632
spec.Setting: found by itself; Settings → System → Clock
photo: module.jpg
photo_style: product
---

You can leave its pull-up pads (R1, R2) empty, since the capture board's bus already has pull-ups.

I run a DS3231 chip on my device, but I have not tried this exact board.
