---
title: 0.14.0 - WireGuard, and an API simple enough for a script
description: Reach the KVM over a WireGuard tunnel without opening a port, and control the computer from a script with plain HTTP calls.
tags: vpn, api, network
date: 2026-07-31
image:
---

**WireGuard.** The device can join a WireGuard peer over its existing network connection. This is off by default. It is a split tunnel: only the device's own tunnel address goes through WireGuard, so the console stays reachable on the local network at the same time. The device generates its own key the first time and shows you the public half to paste into your peer. You give it the peer key, the endpoint and a tunnel address. The tunnel starts in its own task, so a slow or unreachable peer does not hold up boot or the web server.

**An API a script can use.** The console controls the computer over a binary WebSocket protocol, which is efficient and awful to write against. Now there are plain HTTP endpoints for the same things: fetch one JPEG of the screen, move the pointer, click, press a key, type a string. That is enough for a monitoring script, or for an agent that has to look at a computer and press something.

Those endpoints give the same control as the console, so they are behind a setting that is off by default. Each call still needs a session and a computer attached.

[Release v.0.14.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.14.0)
