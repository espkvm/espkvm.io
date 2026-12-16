---
title: 0.42.0 - two things can no longer share a pin
description: The device refuses a setting that would put 2 things on one GPIO. Capture drivers now register themselves, and you can re-plug a keyboard the computer has forgotten from the console.
tags: hardware, console, video
date: 2026-09-03
image:
---

You wire the ATX buttons and the round LCD by hand, and pick their GPIOs in the console. Until now nothing noticed when both used the same pin, or when one of them used a pin the board's own hardware holds, like the capture bus or the Ethernet PHY. You got no error, only a panel that stayed dark or a network that stopped.

The device now refuses such a change, and names the pin and what already holds it. It checks the pins as a set, as they would be after your change. So you can move the display off a pin and give that pin to the buttons in one go, and a clash already stored on a device does not block unrelated edits. The defaults moved too. The buttons started unassigned while the wiring page suggested the same 3 pins the LCD starts on, so if you followed that page you had 3 pins claimed twice.

The capture code no longer calls the TC358743 by name. A driver registers a detect function, and the capture code asks for whatever answers on the bus. It gets back a name to show and a table of operations to control it with. To support another HDMI bridge chip, you add a component. The picture does not change, since there is still only the same one driver. The interface is a guess until I have a second bridge to test it against. The idea comes from Espressif's esp_cam_sensor.

I also worked on 2 cases where the device and the computer do not see each other. In the first there is no picture. A computer that boots faster than this firmware looks for a monitor, finds none, and configures no output. Single-board computers in particular check once and never look again. The device now watches for exactly that case: the source is powered and attached, but nothing is arriving. It then pretends to be unplugged and plugged back in, at 10 seconds, then 20, then 40, and then it stops. It leaves a computer that is switched off alone. The console now says which case it is looking at, where it used to offer the same list of things to check either way.

In the second case the keyboard does not work. A restart resets the device's side of the USB cable while the computer's power never drops. The computer keeps a connection the device has forgotten, and every keystroke is lost. The firmware already came back as a new device once at start-up. Now it tries again as long as the computer has not recognised it. You can also click the USB dot in the status bar and choose "Re-plug USB", which does the same on demand. It takes the device off the bus for 100 ms and back, without restarting either machine.

[Release v.0.42.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.42.0)
