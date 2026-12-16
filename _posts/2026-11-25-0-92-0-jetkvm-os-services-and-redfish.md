---
title: 0.92.0 - JetKVM's OS Services, and Redfish
description: ESP-KVM can get the computer's screen over USB from JetKVM's open-source OS Services. Ruben Jongejan contributed this. I also added Redfish for server tools, and a setting to take control with a click anywhere on the picture.
tags: video, power, console
date: 2026-11-25 21:00
image: /assets/blog/0-92-0-jetkvm-os-services-and-redfish/hero.webp
---

In September JetKVM published [OS Services](https://github.com/jetkvm/os-services): a small program for the target, the computer you control. It captures the screen, encodes it and sends it to the KVM over the USB cable. It is MIT-licensed, and its protocol is meant to be vendor-neutral, so any KVM can use it. Ruben Jongejan added it to ESP-KVM ([#103](https://github.com/espkvm/espkvm/pull/103)).

## What it gives

The target sends the picture itself over USB, so you do not need an HDMI cable. The screen stays sharp, because the target encodes its own desktop. When the program stops, the console goes back to HDMI.

OS Services runs on Windows 11, on macOS with Apple silicon and on Linux. It also has a clipboard, a terminal and file transfer, but ESP-KVM uses only the video for now. [ESP-KVM Tools](/espkvm-tools/) already gives you the clipboard both ways and a clean shutdown. You can run both programs over the same USB cable at the same time.

## How to use it

It is built in on the wired JetKVM Mini. For other boards you can turn it on at build time, with `CONFIG_KVM_ENABLE_USB_VIDEO`.

1. Install OS Services on the target. JetKVM's installers for Windows, macOS and Linux are on [jetkvm.com/os-services/install](https://jetkvm.com/os-services/install). You can also mount them as a disc. In the Media panel, choose an image at a URL and enter `https://os-services.jetkvm.com/jetkvm-os-services.iso`. The target sees a CD with all 3 installers. ESP-KVM reads it from JetKVM's server as needed and copies nothing to the card.
2. In the console, turn on Settings, Video, USB screen sharing, "Allow USB video". The target's USB reconnects once, and the target may ask you to allow the new device.
3. Pair it. The console shows a fingerprint, so compare it before you approve the device on the computer. On Linux you need zenity or kdialog to see the question. Without them, approve the device from the command line with `--approve-kvm <fingerprint>`.

The device takes up to 1920x1200 at 30 fps. The setting is off again after every restart, and it uses no memory while off. While the USB picture runs, you cannot use screen text, screen areas, MJPEG or screenshots, since they need the HDMI picture.

Ruben tested the picture on his JetKVM Mini with a Mac. I tested the rest on a P4-ETH: the USB interface appears and disappears with the switch, and the memory is free again when it is off. My Linux laptop paired but sent no picture, because KDE Plasma 6.6 on Wayland gives a 10-bit screen and OS Services cannot encode it yet.

## Redfish

If you do not know Redfish, you do not need it. The console does everything it does.

Servers have a BMC, such as iDRAC on a Dell or iLO on an HP. Tools that set up machines in bulk talk to it over Redfish: MAAS, OpenStack Ironic, Metal3, Ansible. They switch a machine on, put an installer in its virtual drive and reboot it. A desktop has no BMC, but with Redfish on, an ESP-KVM connected to it answers those calls.

- **Power.** With the ATX wiring the device presses the power and reset buttons. Without it, only "On" works, through Wake-on-LAN and the USB wake signal.
- **Virtual media.** `InsertMedia` takes an image URL, and the target boots that image straight from the web server.

```
curl -k -u admin:PASSWORD -H 'Content-Type: application/json' \
  -d '{"Image":"https://example.com/debian.iso"}' \
  https://espkvm.local/redfish/v1/Managers/1/VirtualMedia/Cd/Actions/VirtualMedia.InsertMedia
```

Redfish has its own password, which gives access only to power and virtual media. It is off by default. Turn it on in Settings, Security, Redfish. I checked it with curl, redfishtool and sushy, the client OpenStack Ironic uses. I inserted a 3 MB ISO from sushy, and the target saw a CD of exactly that size. I have not tested the power buttons over Redfish on a real PC yet, since I have no ATX wiring on the bench. The calls are in [docs/API.md](https://github.com/espkvm/espkvm/blob/main/docs/API.md#redfish).

## Click anywhere

Settings, Input, Pointer, "Start controlling on" now has "Click anywhere". You click the picture to take control, and there is no button over it. The first click only moves the pointer there, so you do not click anything on the target by accident.

The release: [v.0.92.0](https://github.com/espkvm/espkvm/releases/tag/v.0.92.0).
