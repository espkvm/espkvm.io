---
title: M5Stack Unit Button
family: M5Stack
tile_maker: M5Stack
tile_model: Unit Button
kind: control
status: untested
order: 20
role: A button on the box (optional)
chip: Button
summary: A push button on a Grove cable. A short press and a 1.5 s hold each run an action: the target's power button, reset, Wake-on-LAN, a runbook, a dashcam clip or a screenshot.
description: The M5Stack Unit Button on an ESP-KVM box. A short press or a hold runs an action: the target's power button, reset, Wake-on-LAN or a screenshot.
spec.Wiring: the yellow Grove wire to a free GPIO; pressed reads low
spec.Setting: Settings → Power → Button on the box
spec.Firmware: 0.61.0 or newer
link.M5Stack docs: https://docs.m5stack.com/en/unit/button
link.AliExpress: https://s.click.aliexpress.com/e/_c3NiWPfS
photo: module.webp
photo_style: product
---

This is a button on the KVM itself, for someone standing next to it. Set its pin in Settings → Power → Button on the box, then pick one action for a short press and one for holding it for a second and a half:

- the target's power button, or a hard power off
- reset
- Wake-on-LAN
- a runbook, by name
- save the dashcam's last seconds as a clip
- a screenshot to the card
- on a board with WiFi, change the connection: hotspot on and off, the next network mode, or Ethernet and WiFi swapped. Each of these restarts the device.

You can run the same actions on a schedule. The hold action runs as soon as you have held the button long enough, while it is still down, so you know it worked.

Any push button that connects the pin to ground works the same way. For a button that connects it to 3V3, turn on "Button reads high when pressed".

On the M5Stack Unit PoE-P4 the Grove port is GPIO 53 (yellow) and 54. The status display uses the same pair there, so you can have the button or the display.

I have not tried this unit yet.
