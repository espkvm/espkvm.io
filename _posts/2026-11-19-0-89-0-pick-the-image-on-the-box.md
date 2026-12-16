---
title: 0.89.0 - Pick the image on the box
description: The menu on the status screen lists the images on the card and mounts one with the buttons. A Media page shows what the drive holds, so a JetKVM Mini works like an ISO drive with a screen.
tags: storage, display
date: 2026-11-19 22:00
image: /assets/blog/0-89-0-pick-the-image-on-the-box/hero.webp
---

Some admins carry a USB drive with a small screen and a few buttons, like an [IODD](https://iodd.kr/) or a [Zalman VE](https://rmprepusb.com/tutorials/034-the-zalman-zm-ve200-sata-hard-disk-caddy-with-dvd-hdd-fdd-emulation/). They keep a folder of ISOs on it and pick one on the drive before they boot a machine from it. You can now do the same on the status screen of ESP-KVM, with no console open. The JetKVM Mini has the screen and the buttons built in.

## The menu

With virtual media on (Settings, Storage), the menu on the status screen has a Virtual media item. It lists the images on the microSD card, the rescue image if you have written one, Eject and Back. Press to see the next item and hold to mount an image. On a text screen the image in the drive has a `*` in front, and a long name has its start on the first line and its end on the second.

The menu changes the same setting as the console's Media panel, so you see the choice at once in the console, the API and MQTT. It stays after a restart.

On the Mini the bottom side button opens the menu. On other boards you set a button to "menu on the screen", see [docs/wiring.md](https://github.com/espkvm/espkvm/blob/main/docs/wiring.md).

## The Media page

While the drive holds an image, the status screen has one more page. It shows the file name, CD-ROM or disk, the size and the source of the image: the card, a URL, the console tab or the rescue slot. I added the URL and the tab in [0.87.0](/blog/0-87-0-boot-without-the-card/). After Eject the page disappears.

## Discs and sticks

On a colour screen, like the Mini's, you see each image as the kind of drive the computer gets. An ISO is a disc with the file name written around its label, like on a CD-R. Any other image is a USB stick. When you mount an ISO, the disc spins up and stops. A stick blinks its light. The screen switches to the Media page when you mount an image from the menu, the console or the API.

![The status screen: an ISO and a disk image in the menu on the left, the same two in the drive on the right.](/assets/blog/0-89-0-pick-the-image-on-the-box/screens.webp)
