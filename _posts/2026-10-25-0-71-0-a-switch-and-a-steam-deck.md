---
title: 0.71.0 - A Switch and a Steam Deck on the OS button
description: The console now tells a Nintendo Switch and a Steam Deck from a Linux computer. Over USB they look much the same, but over HDMI-CEC each one sends its name. I also fixed H.264 that restarted every few seconds with a Switch.
tags: input, video
date: 2026-10-25 20:00
image: /assets/blog/0-71-0-a-switch-and-a-steam-deck/os-button.webp
---

The OS button on the console's rail shows what you connected: Windows, macOS, Linux or Android. The device guesses it from the USB connection, because each system asks for the USB descriptors in its own order.

A Nintendo Switch in its dock asks in an order much like Linux, and a Steam Deck runs Linux, so both showed a penguin.

Over HDMI-CEC both send their name. The Switch calls itself "NintendoSwitch" with Nintendo's vendor id, and the Steam Deck in the official dock calls itself "Steam Deck". When there is such a name, the console now uses it instead of the USB guess. The button gets the icon of the Switch or the Steam Deck, and its window shows the name and the vendor id from CEC, with the USB fingerprint under it.

If you connect the Steam Deck with a USB-C to HDMI adapter and no dock, it usually has no CEC line at all, and the console still shows it as Linux.

## H.264 restarted every few seconds with a Switch

On rev 3.x chips the device tells the H.264 encoder how many frames a second to expect. The encoder needs it to split the bitrate between frames. The device used to give it the rate it had reached, measured every few seconds.

With 720p60 from a Switch that rate jumped around: 52, then 58, then 52 again. Each new number restarted the encoder, and a restart begins with a keyframe, a large frame that makes the picture stutter.

Now the device gives the encoder 60, 30, 20 and so on, which is the source's rate, or a half or a third of it. It moves to another one only when the reached rate is clearly closer to it, so 52 and 58 both stay at 60. A Steam Deck at 720p60 gets 59 frames a second, and the number was set once, when the picture came up.

[Release 0.71.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.71.0)
