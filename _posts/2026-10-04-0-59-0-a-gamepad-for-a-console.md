---
title: 0.59.0 - a gamepad for a console
description: The device can also be a game controller that you drive from the console: a HORI pad for a Nintendo Switch, or an Xbox 360 pad for Windows and a Steam Deck. Plus Ethernet with WiFi as the backup.
tags: input, console, network
date: 2026-10-04 23:50
image: /assets/blog/0-59-0-a-gamepad-for-a-console/hero.webp
---

## A gamepad

A mouse does nothing on a game console, and a keyboard only types into its search box. So the device can now be a controller as well. Settings -> Input -> Gamepad has 2 kinds:

- **switch**: a wired HORI Pokken pad. A Nintendo Switch takes it as a controller of its own.
- **xinput**: a wired Xbox 360 pad, for Windows, a Steam Deck and Linux.

Each can work next to the keyboard and mouse, or alone (the `_alone` choices), which is how the real pad looks over USB. On my Switch I use `switch_alone`. Windows needs `xinput_alone` too, because it picks the Xbox driver by the IDs of the whole device.

In the console a gamepad button appears at the bottom. It opens a small window with the cross, the face buttons, the shoulders and 2 sticks you drag with the mouse. You can also have the same controls drawn over the picture, the way phone emulators do, and on a phone you play with your thumbs.

The buttons carry Nintendo, Xbox or PlayStation names. The bottom one sends the same signal whatever it is called. The keyboard works while the window has focus: arrows, Enter to confirm, Esc to go back, WASD and IJKL for the sticks. A controller plugged into your own computer works too, because the browser reads it. For scripts there is `POST /api/v1/hid/pad` with `{"press":"a"}`.

<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/UCSkzGHSKWI" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

[Watch it on YouTube](https://www.youtube.com/watch?v=UCSkzGHSKWI).

I played Minecraft on a Switch this way, in the window and in the overlay. I have not tried the Xbox pad on hardware yet.

## Ethernet with WiFi as the backup

On a board with a network port and a WiFi chip, Connection now has "Auto". The device uses the cable and stays joined to the WiFi network. If you pull the cable, traffic moves to WiFi in about a second. When you plug it back, traffic returns to the cable with no restart. The console answers on both addresses, and the certificate names both. On my Function EV the console stayed open over WiFi, Tailscale stayed up, and MQTT came back in 15 seconds.

## Smaller things

- On a narrow screen the rarer buttons in the bottom bar fold into a "..." menu.
- The remote, the gamepad and the floating keyboard stay on the screen when the window shrinks.
- The version badge stays on one line on a phone.

[Release notes on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.59.0)
