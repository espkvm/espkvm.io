---
title: 0.83.0 - Custom firmware for the JetKVM Mini is ready
description: I tested ESP-KVM, open-source custom firmware for the JetKVM Mini, on a real Mini, and you can install it. The Mini's HDMI sound is not wired to the chip, so the device can now be a USB speaker for the computer. The status screen gets a page choice and a sleep timer, and the helper program a new name.
tags: hardware, boards, audio
date: 2026-11-12 23:00
image: /assets/blog/0-83-0-custom-firmware-for-the-jetkvm-mini-is-ready/hero.webp
---

Custom firmware for the JetKVM Mini is ready. The Mini has an ESP32-P4X inside, the chip ESP-KVM runs on, and JetKVM opened its firmware, so I knew the pins. I tested it on a Mini on my desk, and everything I tried works.

## What I checked on the Mini

- The picture from the HDMI input, at 1080p50.
- Ethernet, and updates over the network.
- Keyboard and mouse on the computer.
- The screen and the side button that turns its pages.
- The microSD slot.
- The "Back up the flash" button on the [flasher](/flash/). I also read the flash with esptool, and the 2 files were identical.

The [Mini's page](/boards/jetkvm-mini/) has the steps to install it and to go back. The Mini W is the same hardware with Wi-Fi in place of the Ethernet. ~~ESP-KVM has not run on one yet: I do not have a Mini W.~~ A user runs ESP-KVM on one now.

Here the Mini takes an update over the network. The screen wakes up and shows the progress. After the restart it has the pages I left on.

<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/o4fhGyTnafo" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

[Watch it on YouTube](https://www.youtube.com/watch?v=o4fhGyTnafo).

## Sound over USB

Sadly, the Mini's HDMI sound is not wired. The capture chip can take the sound out of HDMI and send it on 3 wires, but on the Mini those wires are not connected to the P4. JetKVM's own firmware has the same problem and uses a USB speaker instead. I had to add one too.

Turn on Settings, Audio, Sound over USB, and restart. The computer then sees a speaker called "ESP-KVM Speaker". Pick it there as the sound output, and you get the computer's sound in the console, the recordings and the dashcam, the same as with HDMI sound.

The speaker is in the firmware for every board. You can now have sound on boards where HDMI sound is not connected: the M5Stack PoE-P4 with the Display In add-on, which has no audio pins, or any board where you did not wire the 3 I2S pins.

While the speaker is picked, the computer's own speakers are quiet, and a BIOS does not play sound to a USB speaker. On a board where HDMI sound works, HDMI is still the better choice.

I took the idea and the USB descriptor from JetKVM's firmware. Thank you, JetKVM.

## For every board

- The status screen can go dark after a set number of seconds: Settings, Display, Sleep after. The button wakes it on the same page, and an update or a notice wakes it too. Set 0 to keep it on.
- You pick which pages the status screen shows: network, video, health, and the picture on a colour panel. Untick them all and it shows the ESP-KVM logo.
- When another device on the network or the tailnet has the same name, the console says so and offers to rename this one. Until now, 2 boxes with the default name "espkvm" became "espkvm-1" and "espkvm-2", and the console did not tell you.
- The computer now sees the device as "ESP-KVM". The old name was "ESP-KVM Keyboard/Mouse", but the device has long done more than that.
- espkvm-agent is now ESP-KVM Tools. "Agent" today sounds like an AI agent, and this is a small helper program for the computer you control. The code is at [github.com/espkvm/tools](https://github.com/espkvm/tools), and the [page](/espkvm-tools/) has the new install command. The device still talks to an older espkvm-agent, and the new installer removes it.

## Fixed

- A colour screen (GC9A01 or ST7789) could stop drawing after about 10 minutes and then blink every few seconds. Each frame needed a copy in the chip's internal memory, and the frames stopped when that memory ran short. They now go to the screen straight from PSRAM.
- A board with a card-detect switch (JetKVM Mini, M5Stack PoE-P4) tried an empty microSD slot 10 times at boot and filled the log with errors. It now looks at the switch first.
- The boot log showed a harmless error about the GPIO interrupt service.

[Release 0.83.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.83.0)
