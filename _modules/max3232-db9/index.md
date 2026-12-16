---
title: MAX3232 module - DB9
tile_maker: MAX3232
tile_model: RS-232 to TTL, DB9
kind: serial
status: untested
order: 10
role: Serial adapter (optional)
chip: RS-232
summary: A common small board with a MAX3232 and a 9-pin socket. It connects a PC's COM port to two of the device's pins, for the serial console.
spec.Chip: MAX3232 or SP3232, 3.0 to 5.5 V
spec.Wiring: VCC to 3V3, GND, and two free GPIOs for TX and RX
spec.Target side: DB9 socket, plugs into a PC's male COM port
spec.Setting: Settings → Power → Serial console
photo: module.webp
photo_style: product
photo_credit: Photo: Cirkit Designer
---

The COM port on a PC or a server is RS-232. It runs at about ±12 V, which destroys a 3.3 V pin. This module converts it to 3.3 V logic. Its 4-pin side goes to the ESP32-P4 board, and its 9-pin socket plugs into the target.

![3 data wires and power: the device's TX to the module's RXD, its RX to TXD](/modules/max3232-db9/wiring.webp)

## How to wire it

- **VCC to 3V3, never to 5V.** Powered from 5V, its TTL side outputs 5V too.
- **GND to GND.**
- **The device's TX pin to the module's RXD**, and **the device's RX pin to its TXD**.
- **The 9-pin socket into the target's COM port.** If a server has only an internal 10-pin header, use an adapter bracket to bring the port out.

Then open Settings → Power → Serial console, turn it on and pick the 2 pins and the speed. Any 2 free GPIOs work, but avoid 37 and 38, which many boards wire to their own USB-to-serial chip. On the Function EV board GPIO 5 and GPIO 4 are free. A PC BIOS usually runs at 115200 or 9600, Linux at 115200.

## Good to know

- **Labels differ between makers.** The one in the photo has GND, TXD, RXD, VCC in a row. Some makers print TXD on the pin that receives. If nothing comes through, swap the 2 data wires, which does no harm at 3.3 V.
- **A network switch or a router** often has its console on an RJ45 port. You need a "Cisco" console cable to DB9 for that, and then this module.
- **A 3.3 V console needs no module.** Wire a Raspberry Pi or a router's 4-pin header straight to the device's pins.
- I have not run this module myself yet. The wiring is from its datasheet.
