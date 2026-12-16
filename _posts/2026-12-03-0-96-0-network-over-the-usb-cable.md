---
title: 0.96.0 - Network over the target's USB cable, and Esc goes to the target
description: ESP-KVM can now get its network over the USB cable to the target, so it needs no LAN cable of its own. Esc goes to the target, and you hold it to give control back. Tailscale-only and Tailscale sign-in now check the link a connection came in on, and Tailscale-only covers VNC.
tags: network, tailscale, console
date: 2026-12-03 21:00
image: /assets/blog/0-96-0-network-over-the-usb-cable/hero.webp
---

## Network over the target's USB cable

ESP-KVM can now get its network over the USB cable to the target, the computer you control, so the device needs no network cable of its own. [@rvben](https://github.com/rvben) wrote this change ([#111](https://github.com/espkvm/espkvm/pull/111)), and it works on every board.

Turn on Settings > Network > USB network and restart. The target gets a USB network card called "ESP-KVM Network". Share the target's connection with that card, and the device gets an address from the target:

- macOS: System Settings > General > Sharing > Internet Sharing, to "ESP-KVM Network".
- Linux: a NetworkManager connection on that card, set to "Shared to other computers".
- Windows: Internet Connection Sharing on the main connection, to that card.

The console, mDNS and Tailscale work over it, and the network status shows the link with its address. When Ethernet or Wi-Fi is up, the device uses that and keeps the USB cable as a spare. A Tailscale client on the same computer can reach the device straight over the cable instead of through a relay ([microlink#2](https://github.com/espkvm/microlink/pull/2)). On a Mac, Tailscale uses only its main interface, so for now this works from Linux.

Before you rely on it:

- The link works only while the target's system runs and shares its connection. You cannot reach the device this way in the BIOS, during a restart or after a crash, so keep another way in for those.
- The target can reach the console over this network, so you have to keep the console's login on to use it. The target also gives out the addresses here, so the device ignores an address in the tailnet's or the hotspot's range.
- It also ignores an address in a subnet its Ethernet or Wi-Fi is on already, or the 2 networks would mix. NetworkManager's shared mode gives out 10.42.0.x, so if your LAN uses that range, give the shared connection another one: `nmcli connection modify <name> ipv4.addresses 10.43.0.1/24`.

~~It takes the same USB endpoints as the serial port, so with virtual media on, the two do not fit together.~~ Since [0.97.0](/blog/0-97-0-direct-touch/) they fit, because the target gets 1 mouse instead of 2. The old BIOS keyboard and a pad-only gamepad each take the whole port. While a profile with one of them is active, such as the one for a Nintendo Switch, the USB network is off. It comes back with the next profile.

## Esc goes to the target

Until now a single Esc gave control back, which was a problem in vim, a shell or a BIOS.

Now a tap of Esc goes to the target, and you hold it for a moment to give control back. On every press a note at the bottom of the picture reminds you, with a bar that fills while you hold. In relative mouse mode a tap still gives control back, because the browser ends its mouse capture on Esc. To send Esc to the target in that mode, use full screen with the keyboard lock on in Chrome or Edge.

## Fixes

- **Tailscale-only and Tailscale sign-in.** "Console only over Tailscale" and the sign-in of tailnet users without a password used to check the address a connection came from. They now check that it came in over the tailnet itself. Tailscale-only now covers VNC too.
- **A network change on trial** was kept too early when you saved 2 changes together: one that applies at once and one that needs a restart, such as a new address with Tailscale turned on. Now it is kept only once the device is back on the network after that restart.

Release: [v.0.96.0](https://github.com/espkvm/espkvm/releases/tag/v.0.96.0).
