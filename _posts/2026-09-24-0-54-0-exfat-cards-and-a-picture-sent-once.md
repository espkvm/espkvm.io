---
title: 0.54.0 - exFAT cards, all keys in full screen, and a picture that left the device twice
page_title: exFAT cards and all keys in full screen - ESP-KVM 0.54.0
description: A new microSD card works without reformatting now, even above 32 GB. The console can send Alt+Tab and the Windows key to the computer you control. And the device no longer sends every frame twice.
tags: storage, console, video
date: 2026-09-24 12:00
---

## A card as it comes out of the packet

A microSD card above 32 GB comes from the factory as exFAT, often on a GPT partition table. ESP-KVM could read neither, so you had to reformat the card to FAT32 on a computer first. Now both work. The device reads the format off the card when it mounts, so FAT32 and MBR cards behave as before. ~~One file still stays under 4 GB, on exFAT too.~~ Since [0.55.0](/blog/0-55-0-a-real-dvd-drive-and-images-over-4-gb/) an image on exFAT can be larger. This support costs 12 KB of flash.

## All keys in full screen

A browser keeps some keys for itself. Alt+Tab, Ctrl+W and the Windows key never reached the computer you control, and Ctrl+W closed the console. In full screen, with control taken, there is now an "All keys" button. It asks Chromium for those keys, and ~~Esc gives them back~~ holding Esc gives them back (since 0.96.0). Firefox and Safari have nothing like it, so they do not show the button. The console also asks first when you close the tab while you have control.

## Every frame, twice

The console has 2 ways to get the picture: a WebSocket, and an MJPEG stream in an image element for older paths. While the WebSocket had the picture, the console hid the image element but left its address set. The browser kept downloading the stream next to the WebSocket, and every frame left the device twice. At 1080p MJPEG that was 36 Mbit/s where 17 was enough.

## Switching codecs, for good

Switching between MJPEG and H.264 could end with no picture until a restart. Each codec wants several megabytes in a few large pieces, and after hours of work the free memory was sometimes too broken up for that. Now both codecs share one region that the device takes at boot and never gives back. On the M5Stack at 1080p, 8 switches out of 8 worked. The P4-ETH used to refuse a switch to H.264 at 1080p until a restart, and now it works.

Also, updates stick with H.264 and the dashcam running, and signing in from a phone no longer throws out the console you are working in.

[Release notes on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.54.0)
