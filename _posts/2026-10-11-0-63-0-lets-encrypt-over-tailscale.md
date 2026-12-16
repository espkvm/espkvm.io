---
title: 0.63.0 - a Let's Encrypt certificate over Tailscale
description: The device gets a real certificate for its tailnet name and renews it itself. A browser on the tailnet opens the console with no warning and nothing to import.
tags: security, network
date: 2026-10-11 18:00
image: /assets/blog/0-63-0-lets-encrypt-over-tailscale/hero.webp
---

Until now the first visit to the console always started with a certificate warning. The device makes its own CA, and a browser trusts it only after you download it and import it as an authority. You have to do that on every laptop and phone, and some phones make it hard.

If your device is on Tailscale, 0.63.0 gives you another way: a Let's Encrypt certificate for its tailnet name, like `espkvm.tail1a2b3c.ts.net`. Every browser trusts it as is.

## How to turn it on

1. In the Tailscale admin console, on the DNS page, turn on MagicDNS and HTTPS certificates.
2. In the console, turn on Settings -> VPN -> Trusted certificate (Let's Encrypt).

The device then asks Let's Encrypt for the certificate within 10 minutes. To do it at once, press "Get the certificate now" in Settings -> Security -> Device certificate. There you also see each step, and the error if one fails. On my bench the whole order took about a minute.

## How it works

Let's Encrypt has to see proof that the name is mine: a TXT record in DNS with a value only my account could make. The `ts.net` zone belongs to Tailscale, and its control server can publish that record for a node. `tailscale cert` uses the same call. The device already talks to the control server to stay on the tailnet, so it sends the record that way. You do not need a domain of your own, a DNS provider token or an open port.

The rest is plain ACME: an account key, an order, the challenge, a request signed with a fresh key, and the certificate chain at the end. It all runs on the ESP32-P4. The device renews the certificate after two thirds of its life, about every 60 days. If something fails it tries again after 1, 2, 4 and 8 hours, then once a day.

## What stays the same

The device serves this certificate only to a browser that asks for the tailnet name. `espkvm.local` and the IP addresses get the device's own certificate as before, so whatever works today keeps working. Switching between the 2 needs no restart.

Let's Encrypt does not issue certificates for private addresses, so `https://192.168.x.x` still needs the device's CA. The tailnet name also ends up in the public Certificate Transparency logs, and the settings page tells you so before you turn it on.

[Full changelog](https://github.com/espkvm/espkvm/blob/main/CHANGELOG.md) · [Release](https://github.com/espkvm/espkvm/releases/tag/v.0.63.0)
