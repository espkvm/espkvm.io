---
title: 0.95.0 - Tailscale with 64 machines, the Mini W, two display boards
description: ESP-KVM now keeps up to 64 machines of a tailnet, up from 16. A user runs it on the JetKVM Mini W, over its Wi-Fi. I also built images for 2 Waveshare ESP32-P4 display boards, the Touch-LCD-7B and -4B.
tags: tailscale, boards
date: 2026-12-02 21:00
image: /assets/blog/0-95-0-tailscale-with-64-machines/hero.webp
---

## Tailscale with up to 64 machines

The device used to keep 16 machines of the tailnet in its peer table. With more than 16 online at once, it refused the rest, and the log said "Peer table full". [@rvben](https://github.com/rvben) had this problem on a tailnet of 36 machines and sent the fix ([#108](https://github.com/espkvm/espkvm/pull/108)). The table now holds 64.

A bigger table takes more memory, and the ESP32-P4 has little fast internal RAM. The same change therefore moves the table of pings waiting for an answer, which grows with the number of machines, to PSRAM. The extra machines use no internal RAM. Thank you, rvben.

## The JetKVM Mini W, tested

The Mini W is the Wi-Fi model of the JetKVM Mini, with an ESP32-C5 in place of the Ethernet. I tested the Mini, but nobody had run the Mini W's Wi-Fi yet. [@JannF](https://github.com/JannF) put ESP-KVM on one ([#109](https://github.com/orgs/espkvm/discussions/109)). The picture, keyboard and mouse, the buttons and the screen work, over its Wi-Fi. The C5 keeps the firmware it ships with. I marked it as tested on the [Mini W's page](/boards/jetkvm-mini-w/) and removed the warning from the flasher.

## Two Waveshare display boards

This release has images for 2 boards from Waveshare's ESP32-P4-WIFI6-Touch-LCD line. You can plug a 15-pin capture ribbon straight into both.

The [Touch-LCD-7B](/boards/waveshare-touch-lcd/) is the ESP32-P4-WIFI6 with a 7" screen. It has Wi-Fi through an ESP32-C6 and no Ethernet. Its USB-A socket for the computer always has 5 V on it, so you need an A-to-A cable with the 5 V wire cut.

![The Touch-LCD-7B from the back, with the ESP32-P4-Core module, the 15-pin camera connector, the USB-A socket and 2 USB-C, and from the front, its 7-inch screen.](/assets/blog/0-95-0-tailscale-with-64-machines/touch-lcd-7b.webp)

The [Touch-LCD-4B](/boards/waveshare-touch-lcd-4b/) is the 4" panel of a wall-box controller, laid out like the ESP32-P4-Module-DEV-KIT. It has an Ethernet PHY, but the Ethernet pairs go to a pin header and there is no RJ45. It runs on Wi-Fi unless you wire a jack there.

![The Touch-LCD-4B from the back, with the same module, an ESP32-C6, the 2x14 pin header and 2 USB-C, and its 4-inch screen in the frame of Waveshare's wall-box controller.](/assets/blog/0-95-0-tailscale-with-64-machines/touch-lcd-4b.webp)

I could not tell the chip revision of either board from Waveshare's pages, so each has an image for rev 1.x and one for rev 3.x. The flasher asks which chip your board has.

I built the images for both boards from Waveshare's schematics, and nobody has run them yet. The screens come with the boards but stay dark for now. If you do not need a screen, the ESP32-P4-WIFI6 and the Module-DEV-KIT have the same layouts, and both are tested.

## Which board to buy

On a new page, [Which board to buy](/boards/buy/), I list what I would get for each use, from the JetKVM Mini to a PoE board with a capture board. It has only boards that have run ESP-KVM.

Releases: [v.0.95.0](https://github.com/espkvm/espkvm/releases/tag/v.0.95.0), and [v.0.95.1](https://github.com/espkvm/espkvm/releases/tag/v.0.95.1) with the 7B image for rev 1.x.
