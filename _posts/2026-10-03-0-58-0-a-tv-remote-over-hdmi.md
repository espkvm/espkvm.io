---
title: 0.58.0 - a TV remote over HDMI
description: On boards with a TC358743 the device now speaks HDMI-CEC. It shows what is on the cable, sends it remote keys and puts it to sleep. Plus pointer lock for relative mode, which SteamOS needs.
tags: hdmi, input, console
date: 2026-10-03 23:30
image: /assets/blog/0-58-0-a-tv-remote-over-hdmi/hero.webp
---

## HDMI-CEC

An HDMI cable has one more wire besides the picture: CEC, the line a TV remote uses to drive the box plugged into the TV. The TC358743 capture chip has a CEC controller, and on the C790 board the line is wired through. So the device can now act as the TV on that cable.

It finds what is on the other end and asks it who it is. Click the HDMI icon at the bottom of the console and you see the name, the kind of device, the CEC version and whether it is on. When a source answers, a remote button appears next to the on-screen keyboard. The remote has arrows, OK, Back, Home, play and pause, volume, the 4 colour keys and digits. It is a small window over the picture, so you watch the screen react while you press.

You can do the same from the API (`/api/v1/cec`), from runbooks (`hdmi standby`, `hdmi wake`, `hdmi key up`) and from Home Assistant.

<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/hXiaOugYkVM" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

[Watch it on YouTube](https://www.youtube.com/watch?v=hXiaOugYkVM).

I tried it with a Steam Deck in its official dock. The name, the remote keys in the Steam menus and Sleep work. Wake does not: SteamOS wakes up on a controller but not on a CEC message.

You can use it for:

- **Your parents' TV box**, when it stops working and they do not know what to do. They move its HDMI cable from the TV to the KVM, and you fix an update, a sign-in or a setting from your own browser.
- **A kid's game console at home**, in the same way: the account, a stuck update, parental settings.
- **A media box with no keyboard**, such as Kodi or Plex on a Raspberry Pi. You drive it with a remote from the browser.

While the KVM has the cable, the TV shows nothing. To keep both, put an HDMI splitter in front. The [C792](https://wiki.geekworm.com/C792) has one built in, though I have not run it yet.

Only TV boxes, consoles, a Raspberry Pi and similar devices speak CEC. An ordinary PC does not, and then you do not see the remote button. Boards with an LT6911 capture chip have no CEC.

## Pointer lock

In relative mode the computer you control moves its own cursor and speeds it up as it likes, so your browser's cursor and that one never agree. Now, while you are in control, the console hides your cursor and sends only movements. The only cursor left is the one in the picture. Esc gives yours back.

You need this for SteamOS in game mode, where the absolute pointer does not move at all. Switch Settings -> Input -> Pointer mode to relative.

## Smaller things

- The buttons under the picture are icons now: touch, fit / stretch / 1:1, select text, copy text.
- In relative mode a click no longer moves the cursor first. Clicks went out as absolute reports.
- A Steam Deck was shown as Android. It is shown as Linux now.

[Release notes on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.58.0)
