---
title: 0.86.0 - VNC as fast as the browser
description: TigerVNC now gets the same H.264 stream as the browser console. On a JetKVM Mini at 1080p that is 26 fps instead of 6 to 11, and the browser keeps its frame rate while VNC is connected.
tags: vnc, video
date: 2026-11-16 20:00
image: /assets/blog/0-86-0-vnc-in-h264/hero.webp
---

In 0.85.0 the VNC server sent the picture as JPEG. On a JetKVM Mini at 1080p that gave 6 to 11 fps over TLS. The device also had to make a JPEG of every frame in addition to the H.264 stream, so the browser dropped from 21 to about 15 fps while a VNC client was connected.

The hardware can do better. PiKVM made an extension to VNC called Open H.264, and TigerVNC supports it. With this extension the VNC client gets the same H.264 frames as the browser, and the device encodes each frame once.

## The numbers

On a JetKVM Mini at 1080p, over TLS, with the encoder making 26 fps:

- TigerVNC gets 26 fps, every frame the encoder makes.
- The browser gets 26 fps alone and 25 fps with a VNC client connected at the same time.
- On my test screen the H.264 stream needed under 1 Mbit/s. JPEG needed about 25.

I measured the 0.85.0 numbers at 1080p50 and these at 1080p30. The encoder makes about 25 frames a second in both cases.

## What you need

- TigerVNC 1.13 or newer with H.264 support. The Windows builds have it. On Linux it needs a build with FFmpeg. TigerVNC picks H.264 by itself when it can.
- H.264 as the stream codec on the device: Settings, Video, Picture, Stream codec.

A client without H.264 gets JPEG as before, and JPEG is faster too. The device used to hold the end of every frame until the viewer replied to the part before it. Without that wait, JPEG over plain VNC on the Mini went from 13 to 20 fps.

## Fixed

- If a console tab was signed out, for example after a restart, it kept trying to open its keyboard connection every 30 seconds. It now waits for the sign-in.

The full list is in the [changelog](https://github.com/espkvm/espkvm/blob/main/CHANGELOG.md).
