---
title: 0.67.0 - Sound from HDMI
description: The console plays the computer's sound, and recordings and dashcam clips keep it. You connect 3 wires and a ground from the C790 to the board. There is also an Fn keyboard with media keys, pinch zoom on a phone, and a fix for WebRTC on a slow link.
tags: audio, console, recording, input
date: 2026-10-19 21:00
image: /assets/blog/0-67-0-sound-from-hdmi/hero.webp
---

Until now ESP-KVM gave you the picture only. You could not hear the Windows error chime, or tell whether a video on the computer played with sound. In 0.67.0 the console plays the computer's sound.

The HDMI signal carries the sound. The TC358743 on the C790 takes it out and sends it as I2S on a small connector of its own, next to the HDMI socket. Geekworm puts a cable for it in the box. 3 wires (SCK, SD, WFS) and a ground go to free pins on the P4 board, and you pick the pins in Settings -> Audio. The TC358743 drives the clocks, so the device takes whatever rate the source plays. On the Function EV the C790's cable goes to the Raspberry Pi header: GPIO 22, 27 and 53. The M5Stack PoE-P4 and its Display In module have no HDMI sound, because M5Stack left the LT6911D's audio pins unconnected. Since [0.83.0](/blog/0-83-0-custom-firmware-for-the-jetkvm-mini-is-ready/) these boards get sound over USB instead.

I started from Zachary Leahan's audio code in his fork. I kept his idea and rewrote the parts that fixed the pins and the rate at build time.

## In the console

The speaker button under the picture turns the sound on. Over WebRTC the sound goes in the same connection as the picture. With the picture on the WebSocket, the sound comes on a socket of its own, and the browser decodes it with WebCodecs. The device encodes nothing while nobody listens.

The sound encoder runs below the video in priority, so the frame rate stays the same with the sound on.

## In recordings

A recording gets the sound as ~~mono AAC~~ stereo Opus (since [0.68.0](/blog/0-68-0-a-stick-for-the-pointer/)) next to the picture, in the .ts and in a dashcam clip's MP4. When the source plays nothing, the track holds silence, so picture and sound stay in step to the end. The dashcam keeps the last 2 minutes of sound in memory, about 1.3 MB of PSRAM, so the part of a clip from before the event has sound too.

## Also in 0.67.0

- The on-screen keyboard has an Fn layout with F1-F12, Esc, Enter and the arrows for a BIOS, plus the media keys. Media keys on your own keyboard go to the computer too, when your OS lets them through. Brightness works on a laptop's own screen, but not on a monitor on HDMI.
- You can pinch to zoom the picture on a phone or tablet, and move the zoomed picture with 2 fingers.
- Over WebRTC on a slow link the picture kept freezing for a moment. While one frame took long to send, the encoder got ahead and a frame was skipped. That called for a keyframe, which took even longer to send. Now the encoder waits for the send.
- Tailscale uses 28 KB less of the P4's internal RAM, because 3 of its tasks now keep their stacks in PSRAM.

[Release 0.67.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.67.0)
