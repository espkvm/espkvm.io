---
title: 0.32.0 - settings to a file, and back
description: Save the settings to a file before you change them, or use the file to set up a second device like the first.
tags: console
date: 2026-08-23
image:
---

There are 2 new buttons at the bottom of Settings: save to a file and load from a file. Use them to keep a copy of a working setup before you restore defaults, or to set up a second device like the first.

The file is plain JSON with the firmware version and the board in its header, so you can read it and know what it came from.

I left 2 things out of it on purpose:

- Passwords and keys. The device never sends them out at all, so they cannot be in a file it writes.
- The device's own identity. Hostname and static addresses stay as they are, because if 2 devices answer to one name there are 2 certificates, and the browser trusts neither.

When you load a file, the console shows what it would change before anything is written, and afterwards it lists what it skipped.

[Release v.0.32.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.32.0)
