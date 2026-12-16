---
title: 0.4.0 - Wake-on-LAN and a fixed address
description: Wake a sleeping computer with no wiring, and give the KVM a static IP address. A wrong address is easy to undo.
tags: power, network
date: 2026-07-25
image:
---

This release adds 2 small things.

**Wake-on-LAN.** If the computer keeps standby power and has WoL switched on, the Power panel can now wake it with a magic packet. Put the computer's MAC address in Settings and press Wake. You need no optocouplers, wiring or soldering.

**Static addressing that works.** The Network tab has had address fields for a while, but they did nothing. They work now, and DHCP is still the default. If the address does not parse, the device falls back to DHCP at boot. If it is valid but wrong, hold the board's button: it goes back to DHCP and also clears the password.

[Release v.0.4.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.4.0)
