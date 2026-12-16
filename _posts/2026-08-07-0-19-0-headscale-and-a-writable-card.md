---
title: 0.19.0 - your own control server, and a card you can write
description: Point the device's Tailscale client at your own Headscale server, and on rev 3.x boards upload images to the microSD card from the console.
tags: vpn, storage
date: 2026-08-07
image:
---

Tailscale is convenient, but somebody else runs its control server. If you run your own, Headscale or Ionscale, you can point the device at it. There is one field for it in the VPN settings: the control server URL, with a port if it needs one. ~~The rest works the same.~~ This only works since [0.77.0](/blog/0-77-0-tailscale-without-a-key/): before, the device expected the key of Tailscale's own server.

2 smaller things from the same few days:

- On rev 3.x boards the microSD card is writable, so you can upload and delete images from the console. The code was always there but switched off, because the older chip revision times out on SD writes. I verified on hardware that rev 3.x handles it. ~~Pre-3.0 boards stay read-only.~~ Since [0.49.1](/blog/0-49-1-the-rest-of-the-boards/) boards with a rev 1.3 chip write the card too.
- The computer you control now sees the monitor as ESP-KVM. Before, it saw the capture chip's Toshiba name.

I also switched the NANO and Guition builds to pre-3.0 silicon by default. The units a contributor tested turned out to be pre-3.0, and the previous images would not boot on them.

[Release v.0.19.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.19.0)
