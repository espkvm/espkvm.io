---
title: 0.16.0 - Tailscale, right on the device
description: The KVM joins your tailnet by itself, with no gateway, VPS or port forwarding. You can also install the console on a phone's home screen.
tags: vpn, network, console, mobile
date: 2026-08-04
image:
---

WireGuard needs something to connect to: a peer with a fixed address, or a port opened on your router. The device can now use Tailscale directly, which needs neither.

Set a Tailscale auth key in Settings and the device joins your tailnet. Since [0.77.0](/blog/0-77-0-tailscale-without-a-key/) the key is optional: a Sign in to Tailscale button does the same. You can then reach the device at its 100.x address or its MagicDNS name from anywhere you are signed in. Tailscale handles the NAT traversal, so you forward no ports and need no gateway machine. The device uses a native client ported to ESP-IDF 6, which runs in its own task, so joining does not hold up boot.

The device also re-issues its certificate with the tailnet address and the MagicDNS name in it, so the browser trusts the console over Tailscale the same way as on the local network.

**The console is installable.** It has a manifest, a service worker and icons, so you can add it to a phone's home screen and run it full screen, without the browser's own bars. Touch control is now a proper trackpad with acceleration.

The device's own certificate authority is now named after the device, so you can recognise it in a phone's list of trusted credentials. Before, every device's entry looked the same.

[Release v.0.16.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.16.0)
