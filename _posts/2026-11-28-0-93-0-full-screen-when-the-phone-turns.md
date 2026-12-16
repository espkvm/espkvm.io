---
title: 0.93.0 - Full screen when the phone turns, and a USB tab in Settings
description: Turn the phone on its side and the console fills the screen, as on video sites. You can use the gamepad and the USB serial port together, see what fits on the port in a new USB tab, and take screenshots during USB screen sharing. I also fixed HDMI sound, a restart loop and I2C errors.
tags: console, input, video
date: 2026-11-28 21:00
image: /assets/blog/0-93-0-full-screen-when-the-phone-turns/hero.webp
---

On a phone the console now behaves like a video player. Turn the phone on its side and the picture takes the whole screen. Turn it back and you leave full screen. If you pressed the full-screen button yourself, it stays on.

In Chrome on Android you only turn the phone. Other browsers want a tap first, so full screen starts with your first tap after the turn. iPhone Safari does not let a web page go full screen at all, so nothing changes on an iPhone. This is on by default, and you can turn it off in Settings > UI > Full screen.

## The gamepad and the serial port together

Until now you could use the gamepad or the serial port over USB, but not both. They had the same endpoint number, so only one of them could be in the USB description.

Now the device assigns endpoint numbers while it builds that description, and checks that the whole set fits the P4's port. The port has 7 endpoints for data going to the computer and only 4 KB of buffer for all of them together. Keyboard, mouse, gamepad, virtual media and the serial port just fit. If you turn on more, Settings refuses and tells you what to turn off. With all 5 on, there is no room for USB screen sharing, and Settings > Video says so.

With a gamepad on, the whole device uses the gamepad's USB IDs, because Windows and Linux need them to load the gamepad driver. ESP-KVM Tools looks for its port under those IDs too.

Settings now has a USB tab where you can see which function uses the endpoints. Each function has a row with its endpoints and whether it is on right now. 2 bars on top show how full the port is. The switches were in 4 different tabs and are now all here. A function that would not fit is greyed out. I also moved the USB names here from System.

![Settings > USB: the gamepad, virtual media and the serial port take all 7 endpoints and 2.6 of 4 KB of USB memory. Sound over USB is off.](/assets/blog/0-93-0-full-screen-when-the-phone-turns/usb-settings.webp)

## Screenshots during USB screen sharing

This is Ruben Jongejan's second pull request ([console#5](https://github.com/espkvm/console/pull/5)). When the picture comes over USB from OS Services, the Screenshot button becomes "Download screenshot" and the browser saves the frame. Screenshots to the card still need HDMI.

## Fixes

- **HDMI sound on a busy board.** A Function EV with Tailscale, Wi-Fi and Ethernet all running did not start the sound, and the log said "allocate DMA buffer failed" every 2 seconds. The sound receiver needs 10 KB of fast internal memory in one piece. When someone started to listen, the network had already split that memory into smaller pieces. The receiver now takes its memory at boot and keeps it.
- **Restart loop under a flood of connections.** If a client opened new HTTPS connections in a loop while video was running, the device restarted over and over, until it gave up on the firmware and booted the other copy on the flash. On this chip a full TLS handshake takes about a third of a second, and one after another they kept a core busy until the watchdog restarted the device. Handshakes now get a limited share of the time. Above that share the device refuses new connections for a moment and keeps the open ones. A browser that comes back resumes its session in a few milliseconds.
- **"I2C transfer failed ... bus wedged?"** On TC358743 boards this error came dozens of times a minute under 1080p H.264, and now and then with 2 viewers. The bus itself was fine. The task that checks the HDMI input waited for the bus while a lower-priority task held it and could not get CPU time, and each time the device missed one HDMI check. Now the waiting task raises the priority of the task that holds the bus.
- **Rare restart on an HDMI mode change.** ESP-IDF 6.1 frees a DMA channel's controller state before it removes the interrupt handler, and an interrupt in that gap crashed the device. Capture now keeps the controller in use, so ESP-IDF never frees it.

Release: [v.0.93.0](https://github.com/espkvm/espkvm/releases/tag/v.0.93.0).
