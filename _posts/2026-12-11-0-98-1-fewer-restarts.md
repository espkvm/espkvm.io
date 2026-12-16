---
title: 0.98.1 - Fewer restarts, and Report a problem in the console
description: I fixed a crash at start-up, a restart when you opened the console and a stuck viewer. The console can now fill in a GitHub issue with a cleaned log.
tags: diagnostics, network, video
date: 2026-12-11 23:00
image: /assets/blog/0-98-1-fewer-restarts/hero.webp
---

## Fixes

- **A stuck viewer.** If one viewer stopped reading, for example a phone that lost its signal, the picture froze for all the others, and so did the whole console, for up to 20 seconds. Now only that viewer has a problem, and the device disconnects it after 5 seconds. I tested with 3 stuck viewers, and a fourth one kept 20 to 22 fps.
- **A restart when the console opened.** When you opened the console, the device put together the list of settings, and this could use up its internal memory for about a tenth of a second. If the network needed memory at that moment, the device restarted. The list is now in the large external memory.
- **A crash at start-up.** Some firmware images crashed at about 1 start in 10, before the firmware's own code ran. After an update such a crash sent the device back to the old version. The second processor core now waits until the first one is ready. On a test image I built to cause this crash, 15 of 130 starts crashed before the fix and none after it.
- **JetKVM Mini W.** Large transfers over Wi-Fi no longer stall for a second or two. The console page loads in 0.5 to 0.9 s instead of 1.6 to 1.9 s.

## Report a problem

Diagnostics now has a Report a problem button. You can also find it in the Video readout and in the command list, under Help.

You write what happened, and the console adds the details: board, firmware, chip revision, uptime, free memory, the network link, the video signal, frames per second, encoder load, delay and your browser. Under "What goes with it" you can read all of it, including the log, before anything leaves the page. One tick leaves the log out.

Continue on GitHub opens a new issue with the form filled in, and the console saves the whole report as a file. The form has the log's last warnings and errors, as many as fit in the link, and the file has the full log. Drop the file into the last box of the form. Nothing is posted until you press Submit on GitHub. An issue there is public.

## What is taken out of the log

The console removes these:

- Wi-Fi names, user names and email addresses.
- IP and MAC addresses. The console replaces each one with a label like `<lan-ip-1>`. The same address always gets the same label, so you can still see that 2 lines are about one machine.
- Host names under `.local` and `.ts.net`, Tailscale keys and long hex strings.
- Values from your settings that could identify you: the host name, server addresses, chat ids.

The addresses of the project's own servers stay in the log, because a failed update is usually about them. If you download a log yourself from Diagnostics, the console does not clean it, so read it before you post it.

## Boards nobody has reported on

Some boards on the [list](/boards/) are marked untested, because nobody has told me yet how ESP-KVM runs on them. Some others run fine, but I have no measured frame rate for them. On such a board the console asks once for a short report, after the device has had a picture for 10 minutes. The report goes to Discussions with the board's figures. If you press "No, thanks", the console does not ask again in that browser.

To get a realistic frame rate, play a video full screen on the target for 10 seconds before you send it. A still screen sends almost no frames.

## Network

On every Wi-Fi board the device now joins the strongest access point with the chosen name. Before, it joined the first one the scan found. With several access points or both bands under one name, the link could be fast after one restart and barely usable after the next. The log now shows the channel, band and signal of the access point it joined.

Boards with an ESP32-C5 radio have a new WiFi band setting in Settings, Network: Auto, 2.4 GHz only or 5 GHz only. Pick one band if the link on the other is slow where the device stands.

I also fixed IPv6 over Ethernet. The device missed the router's announcements, so on some networks it got no IPv6 address.

## The flasher

The [web flasher](/flash/) now has 3 steps: connect, choose the board, install. It does not choose a board for you. The flasher and most board pages say which USB socket to use, and if you do not see your board in the browser's port list, the page says what to check. If flashing from the browser does not work, the page also has the esptool commands for Windows, macOS and Linux.

Release: [v.0.98.1](https://github.com/espkvm/espkvm/releases/tag/v.0.98.1).
