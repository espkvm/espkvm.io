---
title: 0.91.0 - An RK628 driver for HDMI adapters
description: I wrote a driver for the Rockchip RK628H HDMI bridge on the Waveshare, Radxa and WarpKVM adapters. It has not run on hardware yet. The console also has its first translation, Belarusian.
tags: hardware, console
date: 2026-11-22 22:00
image: /assets/blog/0-91-0-an-rk628-driver-for-hdmi-adapters/hero.webp
---

Someone asked in Discussions for support for the Rockchip RK628 bridge. It is on the [Waveshare HDMI to CSI Adapter (B)](/boards/waveshare-rk628/), on [Radxa's 4K HDMI IN adapter](/boards/radxa-hdmi-in/) and on the open-hardware [WarpKVM boards](/boards/warpkvm-rk628-22p/). This release has a driver for it. I have none of these boards, so it has never run on one, and it may not work.

## Why write it without the board

The C790 works well for me, but some people already have an RK628 adapter, or find one easier to get than a C790. An untested driver is still a better start for them than none, because I can see what is wrong from one log of a real board.

## What it does

- **It finds the chip by itself.** Every image carries the driver, and the firmware looks for the chip after the TC358743 and the LT6911D. You have nothing to set.
- **1080p over 2 lanes.** The chip sends at 1296 Mbit/s on 2 CSI lanes, which is enough for 1080p60. The chip scales a faster source down to 1080p. You do not get 4K, because the ESP32-P4 has 2 lanes and 4K30 needs 4.
- **The same EDID choices** as the TC358743, the monitor name included.
- **Sound over I2S**, wired to the P4 like the C790's.
- **HDMI-CEC** through the chip's own controller, if the board wires the CEC pin to it. I do not know whether these boards do.
- ~~**A rev 3.x ESP32-P4 only.** The chip sends only YUV422, and the images for rev 1.x boards capture RGB888. On a rev 1.x board the log says so and the picture stays off.~~ Since [0.91.1](https://github.com/espkvm/espkvm/releases/tag/v.0.91.1) a rev 1.x board takes it too, MJPEG only.

I wrote it from what Rockchip's own Linux driver does. That driver is GPL, so I took only facts from it and no code.

## If you have one

Flash the latest version, plug the adapter in and send me the log lines tagged `rk628`, from start-up to a source plugged in, in [Discussions](https://github.com/orgs/espkvm/discussions/11) or an issue. I need that log to mark the driver as "tested", whether you get a picture or not.

## The first translation

The console is now in Belarusian too: Settings, UI, Language.

It is also the first language you can get without a firmware release. A translation is now on fw.espkvm.io as soon as I merge it, so the next one will not wait for a new version. To translate the console into your language, see the [translations page](/translations/), and open an issue first so 2 people do not take the same language.

The release: [v.0.91.0](https://github.com/espkvm/espkvm/releases/tag/v.0.91.0).
