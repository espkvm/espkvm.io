---
title: 0.61.0 - a button on the box, and a console you can trim
description: A push button on the device that runs an action, and a UI tab to hide the buttons you never use. Also full screen that shows only the picture, and 4 more M5Stack units.
tags: console, hardware, display
date: 2026-10-08 22:00
image: /assets/blog/0-61-0-a-button-on-the-box/hero.webp
---

## A button on the box

The device can have a button of its own now, for someone standing next to it. Any push button on a free pin works, or the M5Stack Unit Button on a Grove port. In Settings -> Power -> Button on the box you give a short press one action and a 1.5 s hold another:

- the target's power button, or a hard power off
- reset
- Wake-on-LAN
- a runbook, by name
- save the dashcam's last seconds as a clip
- a screenshot to the card

A schedule can run the same actions, and that now includes saving a clip and taking a screenshot. I have not tried this with a real button yet.

## A UI tab in Settings

Settings has a tab for the console itself. "Shown in the console" has a checkbox for each button: the gamepad, the TV remote, recording, screen text, the serial console and the rest. Untick the ones you never use and they leave the bar. This hides only the button. The feature stays as its own settings have it.

The same tab has the vibration on a phone. The on-screen keyboard, the arrow keys and the gamepad give a short tick under the finger. The touchpad ticks every couple of millimetres the finger travels, the way the Steam Controller's pads do. A browser can make a tick longer but cannot make it stronger, so "Strength" picks 12, 25 or 45 ms. It works on Android only, because Safari on an iPhone cannot vibrate.

## Full screen is all picture

In full screen the status strip, the side rail and the bottom bar slide away. They come back over the picture, so the video does not jump. You can bring them back in 3 ways:

- Move the mouse to an edge of the screen. While you have control there is a short pause first, so the target's own taskbar stays usable.
- Tap the small tab at the top with a finger.
- Tap the right Ctrl key on its own, like the "host key" of virtual machines.

They go again a few seconds after you leave them.

![Full screen: the bars are gone until you ask for them](/assets/blog/0-61-0-a-button-on-the-box/full-screen.webp)

## More M5Stack

All the M5Stack parts now have [a page of their own](/boards/family/m5stack/). New this time:

- **Unit OLED (U119)**, a 1.3" 128x64 panel. Its SH1107 sees the glass on its side, so the firmware turns the picture as it sends it. I ran it on the Unit PoE-P4.
- **Unit RTC** is found by itself now. Its chip is a clone of the PCF8563 that reads one bit differently, and a new one holds no valid time. Either was enough for "Auto" to pass it over. "Auto" also looks on the display's bus, where the clock sits on the Unit PoE-P4. I ran it on the board.
- **Unit Glass2**, the transparent 1.51" OLED, and **Unit Relay** for the power button. I have not tried them yet.

M5Stack published the schematic of the Add-on Display In, and I found 2 spare lines on it that I could use. The LT6911D pulses G38 on every resolution change, so the picture now follows a mode change at once. G37 is the microSD socket's card-detect switch, so the device also notices at once when a card goes in or out. That line reads high with a card in, the opposite of most, and my first try read every card as gone.

The same schematic shows that there is no HDMI audio on this add-on, because every audio pin of the LT6911D is left unconnected. I had measured it first, with a new pin probe that counts how fast each pin switches. With a laptop playing a video into the HDMI input, every line the add-on has stayed still.

## Smaller things

- Settings opened on an empty pane until you clicked a tab. It now opens on the first tab.
- In Chrome on a Pixel, full screen pushed the bottom bar off the screen. It stays on now.
- `GET /api/v1/video/status` has `frames` and `frameAgeMs`. "signal" says the HDMI is locked, and these two say that pictures are arriving.
- In the demo, the touchpad on a phone moves the pointer.

[Release notes on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.61.0)
