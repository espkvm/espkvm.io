---
title: 0.60.0 - a serial console, and logs
description: The computer's serial console in the browser and its kernel log over the network. Also the device's own log live, and images the device downloads by itself.
tags: console, diagnostics, media
date: 2026-10-06 12:00
image: /assets/blog/0-60-0-a-serial-console-and-logs/hero.webp
---

## The serial console

Some machines have no screen at all: a NAS, a router, a headless server. Some BIOSes talk over a serial port too. Now you can connect that port to the device. Someone asked for this in #69.

Turn it on in Settings -> Power -> Serial console and pick 2 free pins. The device's TX goes to the target's RX, its RX to the target's TX, and the grounds join. Since [0.74.0](/blog/0-74-0-a-program-on-the-other-end-of-the-cable/) it can also run over the device's USB port, with no wires. You can wire a 3.3 V console, like a Raspberry Pi's, straight in. A real RS-232 port on a PC or a switch needs a MAX3232 module in between, because its levels would burn the pin.

![Settings -> Power -> Serial console: on, the 2 pins and the speed](/assets/blog/0-60-0-a-serial-console-and-logs/settings.webp)

A terminal button then appears at the bottom left, before the HDMI one. It opens a VT100 screen over the picture, as at the top of this post. It shows colours and sends keys the way a terminal does, Ctrl+C included. The device keeps the last 64 KB. If the target printed a boot log or a panic while nobody watched, it is there when you open the terminal.

When there is no HDMI signal, the "No signal" screen has a button that opens the serial console, so on a box without a screen you get there in one click.

Scripts can read `GET /api/v1/serial/log` and type with `POST /api/v1/serial/send`.

## The target's log over the network

This idea came from Reddit. Linux can send its kernel log over UDP with netconsole, and many systems can send syslog the same way. Turn on Settings -> Network -> Netconsole, and on the target (the computer you control) run:

```
modprobe netconsole netconsole=@/,6666@<device IP>/
```

It needs no wires, and it works when the target's disk is gone. A new button shows the lines live. A line with "Kernel panic", "Oops" or another phrase you pick sends a notification, at most one every 30 s.

![The target's kernel log, received over the network](/assets/blog/0-60-0-a-serial-console-and-logs/netconsole.webp)

These lines come over plain UDP, so anyone on the network could send one. They can only cause a notification and never run anything. Set "Accept from" to the target's address.

## The device's own log, live

Diagnostics -> Live log shows the device's log as it is written. Errors and warnings are in colour, and you can hide levels or search. The device keeps 64 KB of it now, 5 times as much as before.

![The device log, live, with a warning in yellow](/assets/blog/0-60-0-a-serial-console-and-logs/device-log.webp)

The log has no passwords or keys, but it names your network, addresses and MAC. Read it through before you post it in an issue.

## Images from a link

The Media panel can now put netboot.xyz into the rescue slot with one click, straight from their site. You can also put any http or https link onto the microSD card. The device downloads it by itself, so the file does not go through the browser, and a link to your NAS works as well. I promised this in #70.

I had to fix one bug for this. With video running, a download over HTTPS broke part-way: the hardware AES needs internal memory for every record, and sometimes there was none. Downloads now ask the server for ChaCha20, which runs in software. Installing a release from GitHub uses the same path.

## Smaller things

- The [flasher](/flash/) and the [tools page](/tools/) can read the chip on a board plugged into your computer: its revision, flash and PSRAM. They suggest the images that fit, and never lock the others.

[Release notes on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.60.0)
