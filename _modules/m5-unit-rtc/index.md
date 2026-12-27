---
title: M5Stack Unit RTC
family: M5Stack
kind: clock
status: tested
order: 40
role: Clock (optional)
chip: RTC8563
summary: A clock with an RTC8563 chip (a PCF8563 twin), a battery inside and a Grove connector.
description: The M5Stack Unit RTC keeps ESP-KVM's clock through a power cut with its own battery. It plugs into the Unit PoE-P4 and takes 4 wires on other boards.
boards: m5-poe-p4
spec.Chip: RTC8563, at 0x51
spec.Connector: Grove (HY2.0-4P), cable in the box
spec.Power: 5V; its own 3.3 V regulator, and the I2C pull-ups go to that
spec.Battery: built in
spec.Setting: found by itself, also on the display's Grove bus
spec.Firmware: 0.61.0 or newer to be found by itself
link.M5Stack docs: https://docs.m5stack.com/en/unit/Unit_RTC
link.AliExpress: https://s.click.aliexpress.com/e/_c45Wq4tS
photo: module.jpg
photo_style: product
---

On the M5Stack Unit PoE-P4 it goes on the Grove port next to a status display, through a Grove hub. The device finds it by itself, because "Auto" looks on the display's bus too. On other boards it takes 4 wires: 5V, GND, SDA and SCL. Its pull-ups go to its own 3.3 V, so 5V on VCC is safe for the ESP32-P4.

I have run it on the Unit PoE-P4 beside a Unit OLED. Before 0.61.0 the device did not find it, for 2 reasons that are both fixed. Its BM8563 reads one bit of the timer register differently from the NXP PCF8563, and a new one holds no valid time until the device first sets it. On older firmware, pick "PCF8563" under Settings → System → Clock, choose "own pins" and enter the display's 2 pins.
