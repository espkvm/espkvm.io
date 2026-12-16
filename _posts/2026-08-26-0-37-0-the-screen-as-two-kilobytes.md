---
title: 0.37.0 - the screen as two kilobytes
description: Over a slow phone connection the console can show a text screen as characters instead of video. You can also give a dashboard a view-only token and go back to any published release.
tags: screen-text, video, security, update
date: 2026-08-26
image:
---

A text screen is about 2 kilobytes. The video of that same screen is megabits a second. When you are online through your phone, the video may not get through at all.

Tick "text when the screen is text" in the video readout and the console shows the characters and stops the stream. The keyboard still reaches the computer, which is most of what you need in a BIOS. You tick it once, and from then on the view follows the computer: characters at the boot menu, the picture the moment a desktop appears, and characters again at the next restart. The console switches only after 2 readings agree, so a screen near the edge of being readable does not flicker between the two. The readings come along the same socket the picture used and carry only what changed, so when you walk through a boot menu the highlight moves about as fast as the computer redraws it.

You can see the selected row too. A menu marks the line you are on by drawing it inverted, and plain text would lose that. The device now reports inverted cells and the console draws them inverted.

**A screen gone to one flat colour is noticed.** The device cannot read the characters on a modern Windows stop screen, because that is a graphical page in a proportional font, with no grid to cut. But such a screen is nearly all one colour and it stays that way, and the device can see this from a few hundred samples. It reports how long the picture has been flat and publishes that to Home Assistant. You decide what it means.

![The console on a phone with the on-screen keyboard up: the target's screen stays fully visible above it, with the touch controls and the status bar in place.](/assets/blog/0-37-0-the-screen-as-two-kilobytes/phone.webp)

**The phone's keyboard stops pushing the picture off the screen.** A phone's on-screen keyboard covers the window without shrinking it, so the console was laid out as if the keyboard were not there. To reach the text field the browser scrolled the page, and the status bar and the top of the picture went off the screen. The console now measures the keyboard and sizes itself to the space that is left, so the whole screen stays visible above it and nothing scrolls.

**A viewing token.** Home Assistant's camera integrations take a URL and little else, so to put a computer's screen on a dashboard you had to turn the login off. Now you can make a token in Settings, Security. There is none until you make one. It opens the MJPEG stream, a single frame and the capture figures, and it cannot press a key or cut the power. The device keeps only its hash, so you see the token once.

**Go back to any published release.** The 2 slots let you step back one version, which helps only while the one you want is still in the other slot. Settings now lists the published releases and installs the one you pick. The browser is not allowed to download the image, so the device fetches it from GitHub itself. This is off until you turn it on, because a KVM often sits where nothing is meant to reach the internet. Ordinary updates do not need it.

There are security changes too: security headers on every answer, a stricter check of who is asking, and a hotspot that is no longer open by default. I also re-read the new code and fixed a long list of things I had not found by running it.

[Release v.0.37.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.37.0)
