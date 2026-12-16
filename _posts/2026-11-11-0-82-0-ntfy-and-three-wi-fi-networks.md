---
title: 0.82.0 - Alerts through ntfy, and three Wi-Fi networks
description: The device sends notifications to ntfy with the screenshot attached and tells you when a new release is out. It remembers up to 3 Wi-Fi networks and joins the strongest. Several of the fixes are about sign-ins.
tags: notifications, network, security
date: 2026-11-11 23:00
image: /assets/blog/0-82-0-ntfy-and-three-wi-fi-networks/hero.webp
---

Until now the device could send alerts to Telegram, a webhook or the browser. I added ntfy as the fourth channel, and it gets the screenshot too.

## ntfy

[ntfy](https://ntfy.sh/) is a small push service. A message posted to a topic goes to every phone subscribed to it. You do not need a bot or an account on ntfy.sh, and you can run the server yourself. In ESP-KVM it is a new column in the table under Settings, Notifications, next to Telegram, the webhook and the browsers.

Enter the topic's address, for example `https://ntfy.sh/espkvm-7f3k9q2m`. Anyone who knows the name of a topic on ntfy.sh can read it, so make the name long. If the topic needs a login, fill in an access token or a user and password. The device attaches the screenshot to the message. If the server takes no attachments, you get only the text.

![The notification table with the ntfy column and a Test button under each channel.](/assets/blog/0-82-0-ntfy-and-three-wi-fi-networks/table.webp)

Each channel you have set up now has its own Test button under the table, so you can try ntfy without a post to Telegram. The setup steps are on the [ntfy page](/integrations/ntfy/).

## A message when a new release is out

The table has a new row, New firmware. With Offer firmware updates on, the device reads the update manifest once a day and sends one message per release, with a link to what changed. At first the row is ticked for every channel. If you untick it everywhere, the device does not check at all.

## Three Wi-Fi networks

You can now enter up to 3 networks in Settings, Network. With more than one, the device scans before it joins and picks the strongest one it knows. If it sees none of them, it tries them in turn.

The Find networks button under each name lists the networks the device can see, strongest first. Click one to fill the name in. The scan needs Wi-Fi on, so the network mode has to be wifi or auto.

![Find networks under the Wi-Fi name field.](/assets/blog/0-82-0-ntfy-and-three-wi-fi-networks/wifi.webp)

## Fixed

- A WebSocket stayed open after its sign-in had ended through a logout, an expiry or a changed password. The device then treated the socket of a view-only sign-in as the owner's, so that viewer could type and click. Sockets now need a live sign-in, and a logout or a password change closes them.
- After 4 wrong passwords the device slept up to 15 s before every answer. The whole web server waited too, and so did the owner's own sign-in. It now answers 429 at once until the pause is over. Wrong current passwords and wrong two-factor codes count as well.
- A button set to change the network mode, the hotspot or the display crashed the device.
- A time zone longer than 39 characters made every schedule fire 3 times in its minute. A schedule that restarts the device ran again after its own restart.
- The pin probe could take the SD card or Ethernet offline until a restart. It now leaves the board's own pins alone.
- On a Mac, a key you pressed together with Cmd stayed down on the computer you control.

The rest is in the [changelog](https://github.com/espkvm/espkvm/blob/main/CHANGELOG.md).

[0.82.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.82.0)
