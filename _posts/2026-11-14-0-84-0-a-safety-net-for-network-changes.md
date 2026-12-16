---
title: 0.84.0 - A safety net for network changes
description: If a network change cuts the device off, it puts the old settings back after 10 minutes, and a device with no network restarts on a schedule. The computer can see plain USB and monitor names instead of ESP-KVM, or your own.
tags: network, security, input
date: 2026-11-14 23:00
---

If you gave a bad network setting to a device on Wi-Fi in another building, someone had to walk over and press the button. Now the device can come back by itself.

## A network change goes on trial

When you change the Wi-Fi password, the address, the connection mode, Tailscale or WireGuard, the device checks for the next 10 minutes that it is still on the network. The gateway has to answer. If you changed a VPN, or made the change over one, that VPN has to come up too. The device also keeps the change if you open the console in that time.

If none of that happens, the device puts the old settings back and restarts. I tried it with a wrong Wi-Fi password, a static address on the wrong subnet and a bad Tailscale server, and each time the device came back on its own. If you made the change over Tailscale or WireGuard, the device keeps it only after a sign-in over a VPN. A console open on the local network does not keep a VPN change that broke remote access.

This is on by default. You can find it in Settings, Network, Safety net.

## A network watchdog

After 30 minutes with no working network, the device restarts. If that does not help, it tries again after 1, 2 and 4 hours, then every 6 hours. If the Wi-Fi chip did not start at all, the first restarts come after 2 and 5 minutes. It does not restart during a recording or an update, or when the Ethernet cable is only unplugged.

## No logout over Tailscale

The device now refuses to log out of Tailscale if you are connected over Tailscale. A logout deletes the keys, and to join again you need a login link, which you cannot reach over the tailnet the device has left. Log out from the local network instead.

## What the target sees

Settings, System, "Seen by the target" has 2 new choices.

USB name can be ESP-KVM, a plain Generic USB Device (with a USB Disk and a USB Speaker), or Custom, with your own manufacturer, product, serial number and USB IDs. ESP-KVM Tools looks for the device by its USB IDs, so it does not find a device with other IDs.

Monitor name can be ESP-KVM, Plain (a monitor named HDMI), or Custom, with your own name, maker code, product code and serial number. This works on boards with a TC358743. Other boards keep the EDID of their own HDMI bridge.

## A serial number of its own

Every device had the USB serial number "0", so two of them on one computer looked like one device to Windows. Now the device makes the serial number from its MAC address. After the update Windows finds it once as new, and its serial port may get another COM number.

## What the target is, on the status display

The status display now shows what is plugged in: Windows, macOS, Linux, Android, a Nintendo Switch or a Steam Deck. You see the logo and the name on the video page, in colour on a colour screen. A Switch and a Steam Deck send their names over HDMI-CEC. For the others the device guesses from the way the computer set up USB, and the console's OS button shows the same guess. On a square screen, such as the JetKVM Mini's, the logo also replaces ON in the USB corner.

## The TV remote with CEC off

The command palette now shows the TV remote even when HDMI-CEC is off, with a button to turn it on.

## Full screen on a phone

With the bars hidden in full screen, the picture went under the camera cutout and lost its top corners. Now it starts below the cutout. When you hold the phone sideways, the touch buttons are in a column to the right of the picture and the on-screen keyboard is less tall, so the picture gets more of the screen.

The full list is in the [changelog](https://github.com/espkvm/espkvm/blob/main/CHANGELOG.md).
