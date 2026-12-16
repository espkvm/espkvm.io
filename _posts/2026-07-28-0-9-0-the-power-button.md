---
title: 0.9.0 - pressing the power button from a browser
description: With a cheap 2-channel optocoupler module the device can press the computer's power and reset buttons and read its power LED.
tags: power, hardware
date: 2026-07-28
image: /assets/blog/0-9-0-the-power-button/817.webp
---

The device can now press the computer's power and reset buttons and read its power LED. You need no custom hardware: a 2-channel PC817 optocoupler module does it, and it keeps the device and the computer electrically apart.

The console has a new Power panel with 3 actions: a click of the power button, a 5 second hold for a hard off, and a reset. It asks before the destructive ones.

You describe the wiring in the settings, so it needs no special build. Set which GPIO pins you used, how long the pulse should be, and which way round the module triggers. If you guess the polarity wrong, change a checkbox. The same firmware runs on a board with nothing wired to it and says the feature is unavailable.

The wiring guide is in [docs/wiring.md](https://github.com/espkvm/espkvm/blob/main/docs/wiring.md).

[Release v.0.9.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.9.0)
