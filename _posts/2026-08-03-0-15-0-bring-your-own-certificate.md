---
title: 0.15.0 - bring your own certificate
description: Install a certificate from your own CA, or a real public one, so browsers trust the device and you have nothing to import.
tags: security
date: 2026-08-03
image:
---

Since 0.11.0 the device has been its own certificate authority. That works if you are willing to import it once on each computer. If you already run a CA, or the device has a real name and a public certificate, you should not have to import anything.

You can now install your own certificate. Upload one PEM file with the chain first and then the private key, which is what `cat fullchain.pem privkey.pem` gives you, and the console is served with it. Delete it and the device goes back to the certificate it makes for itself.

It is safe to try on a device you cannot walk to. Before storing the pair, the device checks that it parses and that the key belongs to the certificate. If the TLS stack still refuses it at start-up, the server comes up with the self-signed certificate.

[Release v.0.15.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.15.0)
