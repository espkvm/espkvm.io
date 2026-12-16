---
title: 0.87.0 - Boot without the card, and a KVM switch
description: Boot the computer from an image on a web server or on the machine you have the console open on, without a copy on the microSD card. One device can also drive a KVM switch in front of several machines.
tags: storage, network, power
date: 2026-11-17 22:00
image: /assets/blog/0-87-0-boot-without-the-card/hero.webp
---

Until now you had to put an image on the microSD card or in the rescue slot before the target, the computer you control, could boot it. A reader on OpenNET asked to boot an ISO from their own computer without storing it on the card. This version can do that, and it can boot an image from a web server. It can also drive a KVM switch, so you can control several machines with one device.

## From a URL

Paste a link in Media and press Boot from URL. The image stays on the server, and the device reads the parts the target asks for with HTTP Range requests. It works without a card, and with images bigger than the card.

The server has to support Range requests. nginx, Apache, Caddy and most NAS servers do. You can use http or https, and the device follows redirects. If it cannot reach the server, Media says why and the device keeps trying.

A link can hold a password or a signed token, so the device stores it as a secret. The API never returns it, and a settings export leaves it out.

## From this computer

Press Boot from this computer and pick a file. The device asks the console tab for each part the target reads, and the tab sends it from the file. You do not upload the file first.

You have to keep the tab open. A banner reminds you, and the browser asks before it closes the tab. If the connection drops or you reload the page, the device waits 15 s for the tab and goes on reading when it is back. After 15 s the drive is empty, as if you had taken the disc out.

You need a full sign-in to serve a file. A view-only one cannot do it.

## Speed

I read the whole drive with dd on a Linux target, with a JetKVM Mini over Ethernet:

| The image is on | Speed |
| --- | --- |
| the microSD card | 5.0 MB/s |
| a web server on the LAN, http | 4.0 MB/s |
| a console tab on the LAN | 1.6 MB/s |

At 1.6 MB/s from the tab a gigabyte takes about 11 minutes, so I suggest the tab for images up to 1 GB, like a netboot ISO or a small installer. For a bigger one, the card or a URL is faster. While the target reads from the tab, the video runs at 2 fps, as during an upload. The console shows how fast the tab sends.

## A KVM switch

You can now connect ESP-KVM to a KVM switch and choose the machine from it. It drives ~~two kinds~~ 4 kinds since [0.94.0](/blog/0-94-0-a-kvm-switch-over-rs-232-or-by-hotkey/), which added RS-232 and the hotkey. The first two:

- **A switch with a select button.** Cheap HDMI and USB switches often change the machine with one button. Wire a free GPIO to that button, and the device presses it as many times as needed. If the switch runs at 3.3 V, you can connect the pin straight to the button. Otherwise connect it through an optocoupler. The device counts the presses. If the switch has a light for each machine, add a wire from the first light, and the count stays right after a press by hand.
- **A TESmart switch over the network.** TESmart switches with a LAN port take commands on TCP port 5000. The device sends the same commands as PiKVM, and every 10 s it asks the switch which machine is on, so it also sees a change you made on the front panel. This kind needs no wires, so it works with the JetKVM Mini, which has no free pins. The switch has no password, so keep it on a network you trust.

In Settings, Power, KVM switch, set the kind, the number of machines and their names. The Power menu then has a button for each machine. Plug the device into a USB port of the switch's hub, because the virtual drive does not work through its keyboard and mouse port. You can also switch with a button on the box, the menu on the screen, a schedule, Home Assistant, or a script with `POST /api/v1/power/switch?machine=3`. The wiring is in [docs/wiring.md](https://github.com/espkvm/espkvm/blob/main/docs/wiring.md#a-kvm-switch).

## Inside

The device used to handle a read from the target in the USB stack's own task. That was fine for a card, but a network read can take seconds, and keys and the mouse use the same stack. Now the USB stack passes each read to a media task and is free again at once. The card and the new sources all use one read-ahead cache in PSRAM. The card is as fast as in 0.86.0.

Ethernet lost packets when many came at once. A fast server sends a whole TCP window together, about 45 packets, and the receive ring held about 7 frames. The device lost about 4% of the packets, and each loss stalled the connection. The ring now has 30 buffers, and the device sends pause frames when they run low. Reading an image over HTTP went from 1.6 to 4.0 MB/s. Every board with Ethernet has this change, and it costs 5 KB of RAM.

## Also

- VNC: on a still MJPEG screen the device read no keys or mouse moves while it waited for a frame, so the first move after a pause came late. Now it reads them while it waits.
