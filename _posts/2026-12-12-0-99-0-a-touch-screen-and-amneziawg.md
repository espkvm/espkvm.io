---
title: 0.99.0 - A 7-inch touch screen, and AmneziaWG
description: A 7-inch DSI touch screen on the device shows its state and the target's picture, and works as a touchpad and keyboard. The WireGuard client speaks AmneziaWG 1.0 to 3.1 and imports a .conf.
tags: display, vpn, network
date: 2026-12-12 23:00
image: /assets/blog/0-99-0-a-touch-screen-and-amneziawg/hero.webp
---

## The touch screen

ESP-KVM now drives a 7-inch 1024x600 MIPI-DSI panel with touch (EK79007 and GT911), such as the one made for the ESP32-P4 Function EV board. It goes into the board's DSI connector, plus two GPIOs for the panel's reset and backlight. Pick it in Settings, Display.

The Status tab is the target's picture plus six cards: network, Tailscale, viewers, chip temperature, microSD, recording. Under the picture are Pause, Screenshot and Record, and lower down the buttons for power, reset, Wake-on-LAN and the KVM switch ports. If something is not set up, its button is not there: no ATX wires, no Power.

Power, reset and anything else that cannot be taken back need a second tap within 3 seconds. The header says what the second tap will do.

![The Status tab after one tap on Power: the header says to tap again](/assets/blog/0-99-0-a-touch-screen-and-amneziawg/status-armed.webp)

The Picture tab shows the target's screen across the whole panel, at up to 10 frames a second. A tap clicks where you tapped. If the device is set to a relative mouse, the panel is a touchpad instead: drag to move the pointer, tap to click. Two fingers zoom up to 4x. Along the bottom there are Esc, F2, F12, Del, Enter, the arrows and Ctrl+Alt+Del. The keyboard button opens a full keyboard, for a BIOS password or a boot menu.

![The Picture tab with the on-screen keyboard open](/assets/blog/0-99-0-a-touch-screen-and-amneziawg/picture-kbd.webp)

QR code opens the console on a phone. Device has brightness, a night dimmer, a touch lock and the firmware update. With Display sleep set the screen goes dark after that time, and a touch wakes it. Log messages that do not show in the picture, from the target's netconsole for example, pop up in the header for a minute.

The panel reads its frame from PSRAM all the time, and the video encoder shares that memory. At 1080p H.264 the stream loses about a tenth of its frame rate while the panel is on.

## AmneziaWG

AmneziaWG is WireGuard with disguised packets, for networks that block WireGuard. The device speaks versions 1.0 to 3.1: junk packets before the handshake, the I1 to I5 packets, random bytes in front of each message, message types picked from a range, header protection and random trailers.

To set it up, take the .conf the server gave you, for example from the Amnezia app, and paste it or pick the file under Import a .conf in Settings, VPN. The device fills in the address, keys, endpoint and the AmneziaWG lines. It lists what it does not use, such as DNS. With the AmneziaWG fields empty the tunnel is plain WireGuard, byte for byte the same packets as before. Tailscale never turns the AmneziaWG part on.

I checked it against an amneziawg-go server with four sets of options: AmneziaWG 3.1 with the options the Amnezia app picks for a new server, 3.1 with header ranges and different prefixes, 1.0, and plain WireGuard. All four made the handshake and the console opened through the tunnel. On 3.1 I also waited for the key renewal at 2 minutes.

## Also for WireGuard

- A preshared key for WireGuard.
- The tab says why WireGuard did not start, for example an endpoint that does not resolve or an AmneziaWG option the device does not take. A tunnel that is up keeps its old settings until the new ones are right, so a typo made from far away does not lock you out.
- WireGuard did not start with an address like `10.9.0.2/24`, the way a .conf writes it. The prefix now sets the netmask.

## Capture with nobody watching

With no viewer, recording, dashcam or screen reading, the capture now keeps 5 frames a second instead of every frame. Screen areas, text watches and the status screens still get their frames, and a new viewer gets a picture at once.

Release: [v.0.99.0](https://github.com/espkvm/espkvm/releases/tag/v.0.99.0).
