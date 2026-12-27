---
title: M5Stack Unit Relay
family: M5Stack
tile_maker: M5Stack
tile_model: Unit Relay
kind: control
status: untested
order: 10
role: Power control (optional)
chip: Relay
summary: One relay on a Grove cable. Wire its contacts across the target's power (or reset) switch pins, and the device presses the button by closing them.
spec.Contacts: COM, NO, NC; 3 A at 30 V DC
spec.Wiring: the yellow Grove wire to a free GPIO; COM and NO across the switch pins
spec.Setting: Settings → Power → ATX wiring
link.M5Stack docs: https://docs.m5stack.com/en/unit/relay
link.AliExpress: https://s.click.aliexpress.com/e/_c3wFPJRw
photo: module.webp
photo_style: product
---

A relay does the same job as the optocoupler board: it closes 2 contacts for a moment, the way the case's own button does. The firmware already supports it.

## How to wire it

- **The Grove cable to the board.** The yellow wire is the signal.
- **COM and NO across the target's power switch pins** on the front-panel header. Polarity does not matter to a switch.
- In Settings → Power → ATX wiring, set **Power button GPIO** to the yellow wire's pin and turn on **Buttons active-high**, because the relay closes when the pin goes high.

One relay works as one button. If you want reset as well, add a second unit on another pin, or use the 2-channel optocoupler board. A relay cannot sense the power LED, so the console cannot show whether the target is on.

On the M5Stack Unit PoE-P4 the Grove port is GPIO 53 (yellow) and 54. The status display uses the same pair there, so you can have the relay or the display.

## Good to know

- The relay clicks on every press. It can switch far more power than this job needs.
- I have not tried this unit yet. The wiring is from its documentation.
