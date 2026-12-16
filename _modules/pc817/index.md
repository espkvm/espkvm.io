---
title: PC817 optocoupler module
tile_maker: PC817
tile_model: Two-channel optocoupler
kind: control
status: untested
order: 5
role: Power control (optional)
chip: Optocoupler
summary: A cheap 2-channel board with screw terminals. With two of them the device presses the target's power and reset buttons and reads its power LED, and stays electrically isolated from the target.
spec.Channels: 2 per board; one board for power and reset, one for the LED
spec.Trigger: high level (the firmware default)
spec.Wiring: IN to a free GPIO, the output across the switch pins
spec.Setting: Settings → Power → ATX wiring
link.Wiring guide: https://github.com/espkvm/espkvm/blob/main/docs/wiring.md
photo: module.webp
photo_style: product
---

The case's power button is a switch across 2 pins of the motherboard's front-panel header. An optocoupler closes the same 2 pins with light, so the computer and the ESP32-P4 board never share a ground. Unlike a relay, it can also read the power LED, so the console shows whether the target is on.

![ESP32-P4 GPIO to PC817 optocouplers to the front-panel header](/modules/pc817/wiring.svg)

## How to wire it

- **First board, outputs.** Wire IN1 and IN2 to 2 free GPIOs, and the board's GND to the device's GND. The 2 outputs go across the power switch pins and the reset switch pins.
- **Polarity on the switch side.** Plug the computer in but leave it off, and measure which pin has a small positive voltage to ground. The collector goes to that pin and the emitter to the other.
- **Second board, the LED.** Wire PLED+ to its input's +, PLED- to its -, and its output to a free GPIO. Use the power LED, because the HDD LED only blinks.
- In Settings → Power → ATX wiring, set the power, reset and LED pins. The 2 buttons come filled in with free pins, and the LED is left unset until you wire it. **Buttons active-high** is on by default. Turn it off if your board presses on a low level.

## Good to know

- The LED side gets only the motherboard's LED current. With the stock input resistor (about 1 kohm) it can read weakly. If the power state jumps around, change that resistor to 220-330 ohm.
- You can leave this out. Everything else still works, and the console hides the power buttons.
- I have not tried this on the bench yet. The wiring is from the parts' datasheets.
