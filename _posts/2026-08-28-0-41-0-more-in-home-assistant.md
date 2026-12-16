---
title: 0.41.0 - more of the KVM in Home Assistant
description: Home Assistant gets an update entity, a camera with a still of the computer's screen and a switch for the jiggler. There are also new diagnostics for when something is wrong.
tags: home-assistant, update, diagnostics
date: 2026-08-28
image:
---

Home Assistant shows which firmware is installed and which one is published, with a button that installs it. For that the device now reads the update manifest itself, at most once every 6 hours. Until now only the console did that, from the browser, which is no use to a dashboard. The entity appears only if you allow the device to fetch releases, because without that it could never show an answer.

There is also a camera that holds a still of the computer's screen. You can take one with a button. A setting also takes one by itself when the screen watch matches a phrase, so the notification that says `kernel panic` arrives with the screen attached. ~~It needs the MJPEG codec, because while H.264 runs there is no still to take.~~ Since [0.51.0](/blog/0-51-0-a-dashcam-for-the-machine-in-the-closet/) it works with H.264 too. The camera is off by default too, because a 1080p frame is a few hundred kilobytes through your broker.

The mouse jiggler is now a switch with its interval beside it, so you can put it in an automation, for example to keep it off during the day and on overnight. Turning it back on restores the interval you had.

There are new diagnostics: free internal memory and the largest unbroken block in it, skipped frames, which firmware slot is running, and why the device last booted. The gap between the first 2 numbers decides whether the H.264 encoder can start at all.

[Release v.0.41.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.41.0)
