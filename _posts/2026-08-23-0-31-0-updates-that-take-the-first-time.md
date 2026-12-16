---
title: 0.31.0 - updates that take on the first try
description: A chip fault during a restart made updates look as if they had been rolled back. I fixed that, along with uploads that died part-way over HTTPS.
tags: update, network
date: 2026-08-23
image:
---

Some of you updated, watched the device come back, and found the old version running. It looked as if the device had rejected the new firmware and rolled back, but something else had happened.

The chip could fault part-way through its own restart. The boot that followed read the new firmware wrong and got nowhere. A few seconds later the watchdog reset the board properly and the old version came up, which from outside looks the same as a rollback. The fault is in ESP-IDF's restart path on chips with external RAM, and a plain restart could trigger it without any update. It is gone in ESP-IDF 6.1, which the releases are now built with.

Updating to this version is enough and needs no cable. The old firmware still does the restart that installs it, so if the device comes back on the old version, run the update once more. ~~From this version on it stops happening.~~ It did not stop: the real cause was found and fixed in [0.52.1](/blog/0-52-1-the-update-that-undid-itself/). [@petrn](https://github.com/petrn) found the restart fault described here in a serial log in [#22](https://github.com/orgs/espkvm/discussions/22).

**Uploads that died at a few percent.** Over HTTPS, when no data arrives for a moment, the TLS library returns a raw "nothing yet". The code was watching for a timeout, so it took this for a broken connection and threw the upload away. Live video can starve a socket for half a minute, so updating with the console open could fail every time. The device now waits for the data to continue.

The rescue hotspot can now also show a join code on the mono OLED, at whatever size the panel can hold.

[Release v.0.31.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.31.0)
