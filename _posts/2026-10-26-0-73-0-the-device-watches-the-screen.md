---
title: 0.73.0 - The device watches the screen
description: Draw a rectangle on the picture and the device watches that area with no tab open. It looks for a change, a picture that stops moving, a saved picture or a colour. There is also a first-run question about profiles, and a remote that docks under the picture.
tags: automation, console
date: 2026-10-26 21:00
image: /assets/blog/0-73-0-the-device-watches-the-screen/hero.webp
---

During a long install I kept a tab open and looked at it now and then, because the progress bar is in one corner and the "Restart now" button turns up in another. Now the device can watch the screen for you.

## Screen areas

Open Automation, then Screen areas, press "New area" and drag over the part of the picture to watch. The device cuts that rectangle into a 16x16 grid and reads the brightness of each cell 5 times a second. Small changes in a cell do not count, so it ignores noise and still catches a thin progress bar that moves slowly (for that one, set "How much of it must differ" to 1%). All of it runs on the device, so you can close the console.

An area fires when it:

- changes
- stops changing for so many seconds (an install that is done, or stuck)
- looks like a picture saved earlier, or no longer does
- turns a colour, or changes colour at all (a status light on a panel)

There is a "Has to last" field for a blinking cursor. You get 8 areas. The device stores them as fractions of the frame, so after a resolution change they stay where they were.

## What it can do

Each area can send a notification, keep a dashcam clip and show in Home Assistant as a binary sensor. A runbook can wait for an area with `wait area Name`, or for it to go off with `gone area Name`. Runbooks could already wait for words on a text screen. With areas, "press F12 at boot, wait for the boot menu, pick the USB stick" also works on a graphical firmware setup.

## Smaller things

A new device asks once what you will plug it into: a server, a media or gaming PC, a Steam Deck, a Switch, an Android TV box. Pick all that fit, or skip it.

![The first-run question: a server, a Steam Deck, a Switch and a Mi TV Stick picked, a media PC and an Android TV box not.](/assets/blog/0-73-0-the-device-watches-the-screen/welcome.webp)

If a connected machine sends its name over HDMI-CEC and has no profile, the console offers to make one. The presets also hide buttons that machine can't use. For a Switch that is the keyboard button. A Mi TV Stick takes power only from its USB port, so its preset keeps the TV remote and little else.

The touch remote can sit as a bar under the picture. The Video readout has graphs of the frame rate and the bitrate for the last minute. On a phone held upright the picture moves to the top, and the space under it is left for your thumb.

I also fixed 2 bugs. A webhook that answered 200 with no length got the same notification over and over. After hours of uptime the stream could drop to MJPEG and stay there until a restart, because the device rebuilt the H.264 encoder when PSRAM had no room for it. Now it rebuilds the encoder only when there is room.

[Release 0.73.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.73.0)
