---
title: 0.52.0 - Support for the M5Stack Unit PoE-P4 with the Display In module
description: A whole IP-KVM the size of a matchbox. Its capture module uses a chip this firmware had never driven. It took me a week to get a picture out of it, and the 3 mistakes on the way were all mine.
tags: hardware, boards, m5stack, video, screen-text, display
date: 2026-09-20 18:00
redirect_from: /blog/0-52-0-the-smallest-one-yet/
image: /assets/blog/0-52-0-m5stack-unit-poe-p4-finally-supported/unit.webp
image_alt: The M5Stack Unit PoE-P4: a dark grey plastic block the size of a matchbox, its pin map printed on the top, an Ethernet socket and a USB-C at one end.
---

Until now every board supported here was built the same way: a P4 board, a capture board and a ribbon between them, in a box that somebody has to print.

The M5Stack Unit PoE-P4 is one object the size of a matchbox. Power and network arrive on one cable and the computer's HDMI on the other, and you need nothing else for a KVM.

It works now, at 23 frames a second at 1280x720, and in H.264 as well. The microSD on the module reads and writes at full speed, so you also get recording, screenshots, the timelapse and the dashcam.

It took me a week, and I was wrong 3 times on the way.

## The module

![The Add-on Display In: a narrow blue board with an HDMI socket at one end, the LT6911D under it, a USB-A socket, and a 24-pin flat cable coming off the back.](/assets/blog/0-52-0-m5stack-unit-poe-p4-finally-supported/add-on.webp)

M5Stack's Add-on Display In carries a Lontium LT6911D. Every other board here uses a Toshiba TC358743, and the 2 chips have little in common. The registers are different, you ask them what they see in a different way, and they use the reset line differently.

Before you buy: that module plugs only into M5Stack's own units. Its cable is not a Raspberry Pi camera ribbon.

## Three wrong answers

**The bus is dead.** Nothing answered on the capture bus at all. I checked for a chip that boots slowly, swapped wires, missing pull-ups and a missing clock, and it was none of them. Reset on this module is wired the other way round from every board before it. When my code released reset the way the old chip wants, it was holding the new one in reset.

**Their firmware never sends anything.** Now the chip answered and reported itself, and a PC on the other end saw a monitor, but not one frame arrived. I got as far as drafting a letter to M5Stack asking for their firmware image. Both reasons were my mistakes. I had left a register window open that locks the chip out of its own settings and takes its HDMI side down with it, and I was looking for the wrong pixel format on the wire.

**The picture is scrambled.** The bytes arrive in one order and the encoder reads them in another. I spent a long time guessing the order by looking at the result. Then I asked the machine at the other end for a screenshot and measured the difference, and that settled it in an hour.

H.264 looked impossible here at first. The encoder in this chip takes one layout, and no hardware on the chip makes it from what the module sends. But the conversion only rearranges bytes, so the processor does it, in place of work it was already doing. I get 15 frames a second at 720p and 6 at 1080p (7.2 since [0.62.0](/blog/0-62-0-faster-and-lighter/)).

You need to set one thing on the machine at the other end. The module's EDID makes a PC treat it as a television, so the picture comes out flat. Set the output range to Full.

## A console that reads as nothing

I also fixed the text-screen reader, which worked on my bench and returned nothing on a real machine.

The firmware does not use OCR to read a text screen. It knows the grid the characters sit on and the shapes drawn on it, so a serial number comes back exactly or not at all. From a real Ubuntu console I got nothing, for 2 reasons at once.

The first was an offset of 4 pixels. 1080 does not divide by 16, and I had assumed that the leftover rows are split between top and bottom. A Linux console leaves them all at the bottom. 4 pixels of offset cut every letter in half.

The second was the font. Two were built in, the one a BIOS uses and the one the kernel carries. A distribution loads neither. It renders its own at boot, thinner than both, so the firmware had never seen the shape of any of its letters.

Both are fixed. I kept the cells read off that screen as a test, so the fix is checked against real pixels from a real machine.

## The rest

The status display can be turned upside down. Crisspii contributed this after designing an enclosure where the panel had to be mounted that way.

The page now has an on-screen keyboard for when you cannot use the real one: on a phone, for a combination the browser swallows, or for a key your local layout does not have.

Settings open in a window instead of the side panel, because there are over a hundred of them and they did not fit a panel well. And every answer the device gives now carries `X-Frame-Options`. It tells old browsers what the content policy already said: this console must not be shown in somebody else's frame.
