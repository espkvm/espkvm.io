---
title: 0.72.0 - A profile for each device
description: With device profiles a Steam Deck gets the relative pointer and a Switch gets the gamepad. The device switches between them by itself, using what it learns about the connected machine over HDMI-CEC or USB.
tags: input, console
date: 2026-10-25 21:00
image: /assets/blog/0-72-0-a-profile-for-each-device/hero.webp
---

I use a Steam Deck and a Switch with the same ESP-KVM device. The Deck works best with the relative pointer and no desktop geometry. The Switch needs the gamepad alone on USB, with no keyboard or mouse beside it. Until now I changed 5 settings by hand every time I swapped the cable.

0.72.0 adds profiles. A profile keeps its own values for some settings and takes the rest from Default, which is the settings you have now. Nothing changes after the update until you make a profile.

## What a profile can hold

For video, a profile can hold the codec, JPEG quality, H.264 bitrate, the frame rate limit and the EDID. For input, it can hold the target OS, pointer mode, sensitivity, desktop geometry, scroll direction, keyboard layout, the gamepad and legacy USB. It can also hold a few console options, like the touch keyboard button. Network, passwords, VPN, recording and pins stay common to all profiles.

## How the device picks one

A profile has a rule: a CEC name or vendor id, and the OS the device guessed from USB. The device checks once a second, and when the same machine has been there for 3 seconds it turns on the profile that fits best. A CEC rule wins over a USB one, because a Switch and a Steam Deck both look like Linux over USB. The device does this itself, with no console open.

The Steam Deck sends its name over CEC only in the official dock. On a USB-C to HDMI adapter the device sees a Linux computer, and the Steam Deck preset will not match it.

The device reads the gamepad and the EDID settings at boot. When a profile changes one of them, the device restarts by itself, once the same machine has been connected for 10 seconds, and no more than twice in a row. Going from the Deck to the Switch means one restart.

You can also pick a profile by hand. It stays on until you connect another machine.

## Making one

There are presets for a Steam Deck, a Switch, a Mi TV Stick and an Android TV box on USB. A TV stick usually has no USB to the device at all, so its preset goes by the CEC name. In the OS button's window, "Profile for this device" makes a profile for the machine connected now and fills in the rule from CEC and USB. Settings shows the active profile's name at the top, and whatever you change goes into that profile. A setting the profile holds has a mark and an "As in Default" button.

![Settings under the Steam Deck profile: Target OS and Pointer mode carry its name, the rest comes from Default.](/assets/blog/0-72-0-a-profile-for-each-device/settings.webp)

You can have up to 8 profiles besides Default. They go into the settings file when you export it. If you roll back to 0.71.0, your Default settings are still there.

[Release 0.72.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.72.0)
