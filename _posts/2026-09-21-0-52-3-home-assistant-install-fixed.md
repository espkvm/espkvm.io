---
title: 0.52.3 - Fixed: firmware install from Home Assistant, and a more reliable MQTT integration
page_title: Fixed: firmware install from Home Assistant - ESP-KVM 0.52.3
description: Pressing Install on the firmware card in Home Assistant gave an error and did nothing, because one field was missing. I fixed it and then went through the rest of the MQTT side.
tags: home-assistant, update
date: 2026-09-21 20:00
image: /assets/blog/0-52-3-home-assistant-install-fixed/ha-install-progress.webp
image_alt: The ESP-KVM firmware card in Home Assistant while an update installs: a progress bar at 40%, installed version 0.52.3-dirty, latest 0.52.3.
---

I got a report on GitHub (#58), and I could see the problem on my own setup too. Press Install on the ESP-KVM firmware card in Home Assistant and you get this:

```
Failed to perform the action update/install. 'payload_install'
```

## One missing field

Home Assistant finds the device's entities from config messages that the device publishes over MQTT. The message for the update entity said where to send the install command, but did not say what to send. Buttons have a default payload. An update entity does not, so Home Assistant looked the field up, found nothing and gave up. The field is there now.

## The rest of the MQTT side

After that bug I read all of the Home Assistant code again and fixed these:

- **The update check blocked every timer in the device.** Once in 6 hours the device asks the update manifest for the newest version. That is an HTTPS request with a 20-second timeout, and it ran on the firmware's timer task, which has a 3.5 KB stack. While it waited, every other timer waited with it. It runs on its own short-lived task now.
- **A long runbook name overflowed a buffer.** A runbook button's name goes into its config message twice. With a long name the message no longer fit in 512 bytes, and the next write went past the end. The buffer is bigger now, and the device drops a message that still does not fit instead of sending it cut off.
- **A retained command would repeat forever.** If you published `restart` with the retain flag by mistake, the broker handed it back on every connect. The device would restart, reconnect and get the command again. The device ignores retained commands now.
- **Version numbers.** My tags look like `v.0.52.3`. Home Assistant's version parser does not know that format, so it treated any difference as an update. It gets `0.52.3` now.

There are smaller fixes too. The device publishes everything again when Home Assistant restarts, and removes the entities for a feature you switched off. It cuts screen text to the 255 characters a state can hold, and a temperature below zero keeps its minus sign. The browser no longer fills the MQTT user and password with your console login.

## What you see now

The update card shows a progress bar while the image downloads, and it links to the release notes. The picture at the top is from my own Home Assistant. There is also a firmware version sensor under Diagnostic, and you see it even when the device is not allowed to check for updates.
