---
title: M5Stack Keyboard for Tab5
family: M5Stack
tile_maker: M5Stack
tile_model: Keyboard for Tab5
kind: terminal
status: tested
order: 2
role: Keyboard for the terminal (optional)
chip: I2C keyboard
description: The keyboard that clips onto the M5Stack Tab5. The ESP-KVM terminal finds it by itself, and what you type goes to the target computer.
summary: The keyboard that clips onto the Tab5. The ESP-KVM terminal finds it by itself, and you type on the target with it.
spec.Connection: the Tab5's expansion connector, I2C at 0x6D
spec.Setting: none, found by itself
link.ESP-KVM terminal: /terminal/
link.M5Stack product page: https://shop.m5stack.com/products/keyboard-for-tab5
link.AliExpress: https://s.click.aliexpress.com/e/_c4UH2MZP
photo: module.webp
photo_style: product
---

The [ESP-KVM terminal](/terminal/) finds this keyboard when it starts and hides its on-screen keyboard while the real one is attached. What you type goes to the target as from a normal keyboard. You can also type in the terminal's own setup screens.

The [Tab5](/modules/m5stack-tab5/) works without it too. An on-screen keyboard appears where you need one, or you can plug a USB keyboard into the USB-A port.
