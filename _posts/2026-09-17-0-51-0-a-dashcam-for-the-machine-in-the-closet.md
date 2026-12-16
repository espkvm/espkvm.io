---
title: 0.51.0 - Recording the screen to microSD: videos, screenshots, dashcam, timelapse
page_title: Recording the screen to microSD, with a dashcam - ESP-KVM 0.51.0
description: ESP-KVM can now record the computer's screen to its own microSD card. Like a car dashcam, it holds the last minutes and saves them when something happens. You can play the recordings in the console, with what was typed as subtitles, and search for words that were on the screen.
tags: recording, dashcam, video, storage, console
date: 2026-09-17 20:00
---

A dashcam in a car records the road onto its own card. It throws away what it does not need and keeps the half minute before a crash. You look at it only afterwards.

A remote console shows you the screen only while you are looking at it, and nobody is looking when a computer locks up at 04:00. This release gives the server a dashcam. The device records the screen to its own microSD card, holds the last minutes, and saves what led up to the stop by itself.

You can also press record to send the screen to the card, or press the camera to save a JPEG there. The recordings panel plays any of it back in the browser.

I made a short clip of it. It shows a recording that already holds what happened before the button was pressed, and then the same recording played back with the typed keys as subtitles.

<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/xXm6DybTtbE?si=eb8T9pPImLTn7Qdq" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

Nothing is installed on the computer shown in the clip. [Watch it on YouTube](https://www.youtube.com/watch?v=xXm6DybTtbE).

## Nothing is encoded twice

The device already encodes the screen as H.264 for the viewers. A recording is that same stream, written into `VIDEO/` as a `.ts` file, so recording adds work for the card and none for the encoder. On the Function EV, with a video playing on the computer, the picture stayed at 21-22 fps while recording and not one frame was lost.

A `.ts` opens in VLC and mpv. If a pulled card, a full card or a power cut ends it early, it still plays up to where it stopped. Long recordings split into files of 10 minutes and stop after an hour. You can change both in the settings.

## What was typed, as subtitles

With keystrokes in recordings switched on, each video gets a `.srt` beside it: "Typed: root", "Ctrl+Alt+Delete", "Down x5", "Left click (812, 440)". Typed text appears as dots by default when you turn this on, and you can have it written out in full if you need that. Put the `.srt` next to the video and any player shows it. The console's own player shows it over the picture.

![A recording plays in the console itself, subtitles and all: a dashcam clip in the player, with "Ctrl+A" and "Typed: esp32" over the picture.](/assets/blog/0-51-0-a-dashcam-for-the-machine-in-the-closet/subtitles.webp)

## The dashcam

The device keeps a loop of the recent past of the screen and writes it out when something happens: the screen stays one colour (a stop screen), a watched phrase appears, the power LED goes off, or you press the button because you want the last minute kept.

The clip becomes an MP4 with a chapter for each event, so you can jump to the moment from the player's chapter menu. With notifications on, you get it in Telegram as a video that plays in the chat. If you press the button again while the device is saving, it adds a chapter and makes the clip longer.

You choose where the device keeps the past. In memory it costs nothing until something happens, and it holds minutes of a still screen or tens of seconds of a playing video. On the microSD card the device writes all the time in short pieces and deletes the old ones. That reaches back the full length on any board, including the ones with an older chip that have almost no spare memory.

## A timelapse, and a player

A timelapse keeps one frame every few seconds and plays them back at 25 fps. An hour at 1 frame in 10 seconds plays in 14 seconds. 8 hours of an install becomes about 2 minutes of video.

Play in the recordings panel streams a recording from the card as it plays, so you do not download it first. An MP4 goes to the browser's own player. The console splits a `.ts` into frames and decodes it with the same H.264 decoder the live picture uses, with seeking and the subtitles over the video.

## Search

While recording, the device reads the screen as characters every 3 seconds and saves the text beside the video. Type a phrase in the panel and it lists where that phrase was on the screen, and plays from that moment. It works on screens a character generator drew, such as a BIOS, a boot menu, an installer or a console. Those are the screens where you look for the line that explains a failure.

## Who else does this

I looked at what the other IP-KVMs offer before building it.

| Device | Screenshot | Recording |
|---|---|---|
| PiKVM | a button in the web interface | not in the interface. The docs say to use `websocat` and `ffmpeg` from a terminal |
| TinyPilot | in the Actions menu | no. They suggest recording your own screen |
| JetKVM | no | no. The request has been open since November 2025 |
| Sipeed NanoKVM | no | no |
| GL.iNet Comet | no | over SSH, `ustreamer-dump` piped to `ffmpeg` |
| ESP-KVM 0.51.0 | a button, to the card and over the API | a button, to the card, plus a dashcam, a timelapse and playback in the console |

Server controllers can already record automatically what led up to a crash. Dell iDRAC keeps the last boots and a video of the last failure, HPE iLO has Console Replay, and Lenovo XClarity keeps boots and failures. All three want an Enterprise licence and come only on server-class hardware. ATEN sells session recording as a separate server product.

ESP-KVM does this on a $40 board and keeps the recordings on a card in the device, so they are not on someone's laptop.

## Also in this release

- The screenshot works on the H.264 codec too. The JPEG engine is idle while H.264 runs, so the device uses it.
- You can start a recording from a runbook (`record 300`, `timelapse 60`, `screenshot`) and from Home Assistant, which also gets a timelapse button.
- The clock can be set over NTP, and the time zone is now a list of cities in Settings. Before, the console never showed that setting.
- Downloads answer HTTP ranges, which the player needs for seeking.

I also fixed these bugs:

- The device could panic when a viewer left mid-frame, because 2 tasks wrote to one TLS connection.
- A second viewer got 2 fps because the first took its wake-up.
- MQTT stopped publishing for good after one over-long message.
- Screenshots failed on the P4-ETH while H.264 ran.
- On the P4-ETH a keyframe came once every 9 seconds instead of every 2.

[The full changelog](https://github.com/espkvm/espkvm/blob/main/CHANGELOG.md) · [the release](https://github.com/espkvm/espkvm/releases/tag/v.0.51.0)
