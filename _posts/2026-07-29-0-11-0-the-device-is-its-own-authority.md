---
title: 0.11.0 - the device becomes its own certificate authority
description: Import one small certificate once and the browser trusts the device from then on. H.264 and the keyboard channel need that trust to work.
tags: security, video
date: 2026-07-29
image:
---

With a self-signed certificate the browser shows a warning page you can click through. That is enough for a settings page. But a browser will not open a WebSocket, or hand video to a hardware decoder, over a connection it does not trust. So if you clicked through, you had no H.264 and, in some browsers, no keyboard.

The device now generates a small certificate authority of its own, once, and keeps it. The console's certificate is signed by that authority. Download the authority from Settings, or from `/cert.pem`, and import it into your computer's trust store. After that the browser trusts the device, the warning is gone, and H.264 and the control channel work.

When the hostname or a static address changes, the device issues a new certificate under the same authority, so you do not have to import anything again.

This release also fixes something broken since 0.9.0. The web server's routing table had one slot too few, and the 2 WebSocket routes were registered last, so those were the ones lost. Every ordinary page still answered, so it looked like a browser problem. H.264, keyboard and mouse work again.

[Release v.0.11.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.11.0)
