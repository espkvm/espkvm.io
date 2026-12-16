---
title: A slot bracket to put ESP-KVM inside the PC
description: A 3D-printed expansion-slot bracket that holds a Waveshare ESP32-P4-ETH and a Geekworm C790 inside a desktop PC, with Ethernet and HDMI on the back panel.
tags: hardware
date: 2026-11-28 12:00
image: /assets/blog/a-slot-bracket-to-put-esp-kvm-inside-the-pc/hero.webp
---

You can now put ESP-KVM inside the PC it controls. I designed a bracket that goes into a free expansion slot, like a network card. It holds a Waveshare ESP32-P4-ETH and a Geekworm C790. The Ethernet and HDMI ports are on the back panel, and the short HDMI cable from the graphics card stays outside.

![The bracket from the back panel side: the Ethernet and HDMI openings, the 2 boards behind them and the USB cable to the target.](/assets/blog/a-slot-bracket-to-put-esp-kvm-inside-the-pc/bracket.webp)

It has 3 parts: the slot cover, the screw tab and a carrier that the boards slide into. You can print them all without supports. The tab slides onto the cover on a dovetail, the carrier sits in 2 channels, and short pieces of 1.75 mm filament hold everything together as pins. You need no screws apart from the case's own.

The RJ45 was hard to fit. A slot is 18.4 mm wide, and the jack with the board under it barely fits. I put the P4 board upside down on tall rails, with the jack in a window in the carrier. The boards slide in from the front, stops at the back hold them, and the middle of the back edge stays free for the USB-C plug and the C790's ribbons. The USB cable to the P4 goes in through a slot at the edge of the cover, so you do not have to pass a plug through it.

![From the other side: the P4 board upside down, its RJ45 in the carrier's window, the C790's ribbon looping over to it.](/assets/blog/a-slot-bracket-to-put-esp-kvm-inside-the-pc/inside.webp)

I also made a second carrier for a P4-ETH with the PoE module. The bracket is for a full-height slot.

The STL files are on [Printables](https://www.printables.com/model/1931808-esp-kvm-pc-case-slot-bracket), and the bracket is in [the catalog](/cases/p4eth-slot-bracket/) with the other cases. The discussion is [#105](https://github.com/orgs/espkvm/discussions/105).
