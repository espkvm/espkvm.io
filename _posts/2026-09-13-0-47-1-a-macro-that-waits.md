---
title: A macro that waits
description: 0.47.1 adds runbooks that wait for words on the screen, DuckyScript, a cron scheduler and push notifications with a screenshot. All of it runs on the device.
tags: input, screen-text, home-assistant, console
date: 2026-09-13
thumb: /assets/blog/0-47-1-a-macro-that-waits/ducky-logo.webp
---

Until now the device could send a macro and read a text screen. In 0.47.1 it can do both together: a macro can wait for words on the screen. The device can also run things on a schedule and send you notifications.

## Runbooks

A runbook is a macro with a few new lines. `wait Press F2` holds until a row of the screen says so, `gone Loading` holds until it stops saying so, and `timeout 120` sets how long to hold. It runs on the device, so it carries on with the browser closed. If a phrase never turns up, the runbook fails and tells you which line it was on. You can use it to enter the setup, pick the boot device or answer an installer, jobs that used to need somebody watching.

~~Waits only see a text screen. On a picture they wait out their timeout and say so.~~ Since [0.73.0](/blog/0-73-0-the-device-watches-the-screen/) a wait can also watch a screen area, so it works on a graphical firmware setup too. Each runbook is a button in Home Assistant, with a sensor saying how the last run went.

## DuckyScript

![DuckyScript is Hak5's payload language for the USB Rubber Ducky. The name and the duck are theirs.](/assets/blog/0-47-1-a-macro-that-waits/ducky-script.webp)

Paste a Hak5 payload into a macro or a runbook and it runs as it is: `REM`, `STRING`, `DELAY`, `DEFAULT_DELAY`, `REPEAT`, and chords like `GUI r`. The device recognises it by its upper-case verbs, so you do not have to switch anything. It supports the keyboard only.

## A scheduler

You write 5-field cron lines, and they fire Wake-on-LAN, an ATX button, a runbook or a restart. The scheduler needs to know the time, so it sets the clock over SNTP. A server on the local network is fine, and you do not need the internet. Until the clock is set, the scheduler does nothing and tells you so.

## Push notifications

When a watched phrase appears, or the screen goes blank, the device sends a message to Telegram or a webhook. ~~On the MJPEG codec~~ The screenshot goes with it (with H.264 too since [0.51.0](/blog/0-51-0-a-dashcam-for-the-machine-in-the-closet/)). You can add the end of the device log, which helps to explain the alert. Notifications are off by default. They run in their own low-priority task and take none of the encoder's internal RAM.

The script language is described on one page: [espkvm.io/scripts](/scripts/).

[Release 0.47.1 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.47.1)
