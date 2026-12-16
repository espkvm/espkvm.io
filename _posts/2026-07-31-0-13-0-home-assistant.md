---
title: 0.13.0 - the KVM shows up in Home Assistant
description: Turn on MQTT and Home Assistant finds the KVM as one device, with sensors for its state and buttons for power, reset and Wake-on-LAN.
tags: home-assistant, security
date: 2026-07-31
image: /assets/blog/0-13-0-home-assistant/ha.webp
---

If you run Home Assistant, the KVM can now appear there as an ordinary device. Turn MQTT on in Settings and point it at your broker, and Home Assistant discovers it automatically. You write no YAML.

What you get:

- sensors for chip temperature, viewers, video mode, frame rate, codec, bitrate, uptime and free memory
- sensors for whether HDMI has a signal, whether a computer is attached over USB, and whether that computer has power
- buttons for power, reset, force off, Wake-on-LAN and restarting the KVM itself
- an availability topic, so the device shows as offline when it is offline

TLS is supported. The device can verify the broker against the built-in certificate bundle, or skip the check for a self-signed broker.

MQTT is off by default.

There is a security fix in the same release: while the default password is still in force, a session can reach only the login endpoints. Before, only the console enforced that, which is the wrong place for it.

[Release v.0.13.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.13.0)
