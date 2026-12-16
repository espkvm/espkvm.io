---
title: 0.29.0 - you can watch an update happen
description: During an update the console fills the screen and names the step it is on. Afterwards it says which version came back.
tags: update, console
date: 2026-08-22
image:
---

Installing firmware used to show a progress bar and then nothing for a long time.

The console now takes over the screen and shows the steps, the one it is on, and a fan of rays that fills as it goes. The device is busy and not talking while it writes the image and restarts, so there is nothing to measure. Those steps fill according to how long they usually take, and then turn into a sweep instead of sitting at 100% looking stuck. You see the same screen when you restart from Settings or switch the network.

At the end the console says which version came back. A restart ends the session, so an update that rolled back looked exactly like one that worked, and you found out days later. Now it tells you: "came back on 0.28.0, not 0.29.0". [@petrn](https://github.com/petrn) asked for this in [#23](https://github.com/orgs/espkvm/discussions/23).

[Release v.0.29.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.29.0)
