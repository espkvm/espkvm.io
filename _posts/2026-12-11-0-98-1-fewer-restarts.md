---
title: 0.98.1 - Fewer restarts, and Report a problem in the console
description: Fixes for a crash at start-up, a restart when the console opened and a stuck viewer. The console can now fill in a GitHub issue with a cleaned log.
tags: diagnostics, network, video
date: 2026-12-11 23:00
image: /assets/blog/0-98-1-fewer-restarts/hero.webp
---

## Fixes

- **A stuck viewer.** One viewer that stopped reading, such as a phone that lost its signal, froze the picture for everybody else and the whole console for up to 20 seconds. Now only that viewer is affected, and it is dropped after 5 seconds. In a test with three stuck viewers, a fourth one kept 20 to 22 fps.
- **A restart when the console opened.** Opening the console could use up the device's internal memory for about a tenth of a second, while the device put together the list of settings. If the network needed memory in that moment, the device restarted. That list now goes to the large external memory.
- **A crash at start-up.** Some firmware images crashed at about one start in ten, before the firmware's own code ran. After an update such a crash sent the device back to the old version. The second processor core now waits until the first one is ready. On a test image built to hit it, 15 of 130 starts crashed before the fix and none after it.
- **JetKVM Mini W.** Large transfers over Wi-Fi no longer stall for a second or two. The console page loads in 0.5 to 0.9 s instead of 1.6 to 1.9 s.

## Report a problem

Diagnostics has a Report a problem button now. It is also in the Video readout and in the command list, under Help.

You write what happened, and the console adds what it knows: board, firmware, chip revision, uptime, free memory, the network link, the video signal, frames per second, encoder load, delay and your browser. Under "What goes with it" you can read all of it, the log too, before anything leaves the page. The log can be left out with one tick.

Continue on GitHub opens a new issue with the form filled in, and the console saves the whole report as a file. The form gets the log's last warnings and errors, as many as fit in the link, and the file has all of it. Drop the file into the last box of the form. Nothing is posted until you press Submit on GitHub, and an issue there is public.

## What is taken out of the log

- Wi-Fi names, user names and email addresses.
- IP and MAC addresses. Each one becomes a label like `<lan-ip-1>`, and the same address always gets the same label, so you can still see that two lines are about one machine.
- Host names under `.local` and `.ts.net`, Tailscale keys and long hex strings.
- Values from your settings that name something of yours: the host name, server addresses, chat ids.

The project's own hosts stay readable, because a failed update is usually about them. A log downloaded by hand from Diagnostics is not cleaned, so read it before you post it.

## Boards nobody has reported on

Some boards on the [list](/boards/) are marked untested: nobody has told me yet how ESP-KVM runs on them. Some others run fine but have no measured frame rate. On such a board the console asks once for a short report, after the device has had a picture for ten minutes. The report goes to Discussions with the board's figures. "No, thanks" means it never asks again in that browser.

For a fair frame rate, play a video full screen on the target for ten seconds before you send it. A still screen sends almost no frames.

## Network

On every Wi-Fi board the device now joins the strongest access point with the chosen name. Before, it joined the first one the scan found, so with several access points or both bands under one name the link could be fast after one restart and barely usable after the next. The log has a line with the channel, band and signal it joined.

Boards with an ESP32-C5 radio have a new WiFi band setting in Settings, Network: Auto, 2.4 GHz only or 5 GHz only. Pick one band if the link on the other is slow where the device stands.

IPv6 over Ethernet: the device missed the router's announcements, so on some networks it got no IPv6 address.

## The flasher

The [web flasher](/flash/) is three steps now: connect, choose the board, install. No board is chosen for you. Most board pages and the flasher say which USB socket to flash through, and if the board does not show up in the browser's port list, the page says what to check. The section for when the browser will not do it has the esptool commands for Windows, macOS and Linux.

Release: [v.0.98.1](https://github.com/espkvm/espkvm/releases/tag/v.0.98.1).
