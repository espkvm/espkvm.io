---
title: 0.69.0 and 0.69.1 - Faster memory, faster H.264
description: On boards with a rev 3.x chip the memory now runs at 250 MHz instead of 200, and 1080p H.264 goes from 22 to 27 frames a second. In 0.69.1 720p goes from 26 to 59.
tags: video, hardware
date: 2026-10-24 12:00
image: /assets/blog/0-69-0-faster-memory-faster-h264/hero2.webp
---

On a rev 3.x chip, 1080p H.264 ran at 22-24 frames a second, and I wanted to know what limits it.

The encoder was busy 96-99 % of the time, so it is the limit. A 1080p frame took 43 ms. For each frame the encoder reads the picture and a reference frame from PSRAM and writes the result back, so I looked at the memory first.

## 250 MHz instead of 200

The PSRAM sits inside the ESP32-P4 package. On rev 3.x chips it can run at 250 MHz. On rev 1.x the limit is 200, and the build system does not offer more. With 250 MHz a frame takes 36 ms, down from 43.

I measured both builds on the same Function EV, one after the other, with "Measure the delay" in the console. It measures the time from moving the pointer on the computer until the browser shows the move. The H.264 went over WebRTC.

| 1080p H.264 | 200 MHz | 250 MHz |
|---|---|---|
| Encode a frame | 43 ms | 36 ms |
| Frames a second | 22.5 | 26.5-27 |
| Delay, same network | 150 ms | 118 ms |
| Delay, phone network over Tailscale | 190 ms | 174 ms |

The delay drops by more than the 7 ms the encoder saves, because with frames closer together the pointer's move also gets into a frame sooner. Over the phone network the 2 measurements did not get the same connection: the round trip was 23 ms while I measured the 200 MHz build and 43 ms while I measured the 250 MHz one. The 250 MHz build was faster all the same.

At 720p a frame encodes in 16 ms, down from 18.5, and the delay goes from 79 to 67 ms. The frame rate stayed at about 26, and the encoder was busy only 41 % of the time. I explain that in the part about 0.69.1 below.

The change is one line in the build settings of every rev 3.x board. Builds for rev 1.x chips are the same as before.

I ran it for 10 minutes of 1080p video and then for a night. It was 37 &deg;C under load, with no errors and no restarts. I tested it on the Function EV. The other rev 3.x boards have the same chip and memory inside it, so they should get the same.

## Where 30 is

Espressif gives 30 frames a second at 1080p for this encoder, but with YUV420 input, which is 12 bits a pixel. The HDMI bridge sends YUV422, which is 16 bits. I tried giving the encoder YUV420. It was 13 % faster, while the smaller frame suggests 25 %.

The rev 3.x chip has a block in the camera input that should turn YUV422 into YUV420 on the way in, at no cost. I could not get it to write anything in that mode. The other way is a second pass through the memory, and the encoder is already short of memory speed. So it stays at 27 for now.

## 0.69.1: 720p at 59

720p stopped at 26 with the encoder half idle. When I raised the frame rate limit from 30 to 60 in the settings, it went to 51-54 at once. So the limit held it back, and the limit also counted wrong.

The source sends 60 frames a second, a frame every 16.7 ms. With a 30 fps limit every second frame should go out, 33.3 ms after the last one. The check threw away a frame that came a fraction of a millisecond early, and then the next one went out after 50 ms. On average that gave 25-26 frames a second where it should have been 30.

Now the device keeps a schedule: every 33.3 ms the next frame is due, and it takes a frame that comes a little early. With the limit at 30 it gives 30.0, and with the limit at 60 it gives 59.

The default limit is now 60. If you set the limit yourself, your value stays. 1080p does not change: the source sends 30 frames a second, and the encoder manages 27 of them.

The higher limit caused one problem. The encoder divides the bitrate by the frame rate it is told. If it is told 60 while the source sends 30, it gives each frame half the bits. So the encoder now gets the lower of the two, the limit and the source's rate.

| 720p from a 60 Hz source | 0.69.0 | 0.69.1 |
|---|---|---|
| Frames a second | 26 | 59 |
| Encoder busy | 41 % | 93 % |
| Delay, same network | 67 ms | 70 ms |

The delay stayed about the same. The spread between tries is bigger than the difference.

[Release 0.69.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.69.0), [release 0.69.1](https://github.com/espkvm/espkvm/releases/tag/v.0.69.1)
