---
title: 0.99.0 - A 7-inch touch screen, and AmneziaWG
description: You can connect a 7-inch DSI touch screen to the device. It shows the device's state and the computer's picture, and works as a touchpad and keyboard. The WireGuard client supports AmneziaWG 1.0 to 3.1 and imports a .conf.
tags: display, vpn, network
date: 2026-12-12 23:00
image: /assets/blog/0-99-0-a-touch-screen-and-amneziawg/hero.webp
---

## The touch screen

ESP-KVM now works with a 7-inch 1024x600 MIPI-DSI panel with touch (EK79007 and GT911), such as the one made for the ESP32-P4 Function EV board. Plug it into the board's DSI connector and wire 2 GPIOs for the panel's reset and backlight. Then pick it in Settings, Display.

The Status tab shows the picture of the target, the computer you control, and 6 cards: network, Tailscale, viewers, chip temperature, microSD and recording. Under the picture are Pause, Screenshot and Record, and below them the buttons for power, reset, Wake-on-LAN and the KVM switch ports. You see only the buttons for things you have set up. For example, without ATX wires there is no Power button.

Power, reset and other actions you cannot undo need a second tap within 3 seconds. The header says what the second tap will do.

![The Status tab after one tap on Power: the header says to tap again](/assets/blog/0-99-0-a-touch-screen-and-amneziawg/status-armed.webp)

The Picture tab shows the target's screen across the whole panel, at up to 10 frames a second. Tap to click at that spot. If you set the device to a relative mouse, the panel works as a touchpad instead, where you drag to move the pointer and tap to click. Zoom up to 4x with 2 fingers. Along the bottom there are Esc, F2, F12, Del, Enter, the arrows and Ctrl+Alt+Del. The keyboard button opens a full keyboard, for a BIOS password or a boot menu.

![The Picture tab with the on-screen keyboard open](/assets/blog/0-99-0-a-touch-screen-and-amneziawg/picture-kbd.webp)

Scan the code on the QR code tab to open the console on a phone. The Device tab has brightness, a night dimmer, a touch lock and the firmware update. If you set Display sleep, the screen goes dark after that time, and a touch wakes it. Log messages that you cannot see in the picture, for example from the target's netconsole, appear in the header for a minute.

The panel reads its frame from PSRAM all the time, and the video encoder shares that memory. At 1080p H.264 the stream loses about a tenth of its frame rate while the panel is on.

## AmneziaWG

AmneziaWG is WireGuard with disguised packets, for networks that block WireGuard. The device supports versions 1.0 to 3.1, with junk packets before the handshake, the I1 to I5 packets, random bytes in front of each message, message types picked from a range, header protection and random trailers.

To set it up, take the .conf the server gave you, for example from the Amnezia app, and paste it or pick the file under Import a .conf in Settings, VPN. The device fills in the address, keys, endpoint and the AmneziaWG lines. It also lists the lines it does not use, such as DNS. If the AmneziaWG fields are empty, the tunnel is plain WireGuard, with exactly the same packets as before. Tailscale never turns the AmneziaWG part on.

I tested it against an amneziawg-go server with 4 sets of options: AmneziaWG 3.1 with the options the Amnezia app picks for a new server, 3.1 with header ranges and different prefixes, 1.0, and plain WireGuard. All four made the handshake and the console opened through the tunnel. On 3.1 I also waited for the key renewal at 2 minutes.

## Also for WireGuard

- You can set a preshared key for WireGuard.
- The VPN tab says why WireGuard did not start, for example an endpoint that does not resolve or an AmneziaWG option the device does not accept. A tunnel that is up keeps its old settings until the new ones are right, so you do not lock yourself out with a typo when you are far away.
- WireGuard did not start with an address like `10.9.0.2/24`, the way a .conf writes it. The prefix now sets the netmask.

## Capture with nobody watching

When there is no viewer, recording, dashcam or screen reading, the device now captures 5 frames a second instead of every frame. Screen areas, text watches and the status screens still get their frames, and a new viewer gets a picture at once.

Release: [v.0.99.0](https://github.com/espkvm/espkvm/releases/tag/v.0.99.0).
