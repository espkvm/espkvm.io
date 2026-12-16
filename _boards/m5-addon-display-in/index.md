---
title: M5Stack Add-on Display In
family: M5Stack
kind: capture
status: tested
order: 30
role: The capture, M5Stack units only
summary: A Lontium LT6911D and a microSD slot, on a 24-pin flat cable. It fits only M5Stack's Unit PoE-P4.
bridge: LT6911D
spec.Bridge: Lontium LT6911D
spec.Input: HDMI
spec.15-pin ribbon: no
spec.22-pin ribbon: no
spec.24-pin ribbon (M5Stack): yes, M5Stack's own flat cable to the Unit PoE-P4
spec.HDMI out: no
spec.Size: 63.1 x 20.3 mm, 15.5 mm tall
spec.microSD: yes
spec.HDMI-CEC: no; the line is wired to the chip, but its CEC is undocumented
spec.HDMI audio: no; the chip's audio pins are not connected
spec.Measured: 720p MJPEG at 23 fps
link.M5Stack shop page: https://shop.m5stack.com/products/add-on-display-in-for-poe-p4-lt6911d
link.AliExpress: https://s.click.aliexpress.com/e/_c4cMsPsD
photo: board.webp
photo_style: product
---

This is not a TC358743 board. It plugs onto the 24-pin flat cable on M5Stack's Unit PoE-P4 and PoE-P4X. The other boards here use a 15-pin or a 22-pin camera cable, so it does not fit them and they cannot drive it.

Give it 720p, or 1080p at 30 Hz. The bridge writes every frame it receives into memory, and on the PoE-P4 1080p at 60 Hz leaves little for the encoder. The numbers are on [the PoE-P4 page](/boards/m5-poe-p4/).

The LT6911D cannot tell whether the source is switched on, so after a long "No signal" the console offers a Reconnect HDMI button with a countdown.

It has no HDMI audio, and you cannot switch it on. M5Stack's [schematic](https://m5stack-doc.oss-cn-shenzhen.aliyuncs.com/1265/SCH_UnitPoEP4_display_in_V0.3_SCH_PDF_20260326_2026_03_26_16_04_18.pdf) marks every audio pin of the LT6911D as not connected. I also probed every line between the add-on and the board while a laptop played a video into the HDMI input, and found no signal on any of them.
