---
title: 0.95.0 - Tailscale with 64 machines, the Mini W, two display boards
description: ESP-KVM now keeps up to 64 machines of a tailnet, up from 16. A user runs ESP-KVM on the JetKVM Mini W, over its Wi-Fi. And images for two Waveshare ESP32-P4 display boards, the Touch-LCD-7B and -4B.
tags: tailscale, boards
date: 2026-12-02 21:00
image: /assets/blog/0-95-0-tailscale-with-64-machines/hero.webp
---

## Tailscale with up to 64 machines

The device kept 16 machines of the tailnet in its peer table. With more than 16 online at once, it turned the rest away, and the log said "Peer table full". [@rvben](https://github.com/rvben) hit it on a tailnet of 36 machines and sent the fix ([#108](https://github.com/espkvm/espkvm/pull/108)): the table now holds 64.

More slots take more memory, and the fast internal RAM is the tight part on the ESP32-P4. So the same change moves the table of pings waiting for an answer, which grows with the slots, to PSRAM. The extra machines cost no internal RAM. Thank you, rvben.

## The JetKVM Mini W, tested

The Mini W is the Wi-Fi model of the JetKVM Mini, with an ESP32-C5 in place of the Ethernet. I tested the Mini, but the Mini W's Wi-Fi had not run anywhere. [@JannF](https://github.com/JannF) put ESP-KVM on one ([#109](https://github.com/orgs/espkvm/discussions/109)): the picture, keyboard and mouse, the buttons and the screen work, over its Wi-Fi. The C5 keeps the firmware it ships with. The [Mini W's page](/boards/jetkvm-mini-w/) now says tested, and the flasher no longer warns about it.

## Two Waveshare display boards

Images for two boards from Waveshare's ESP32-P4-WIFI6-Touch-LCD line. A 15-pin capture ribbon plugs straight into both.

The [Touch-LCD-7B](/boards/waveshare-touch-lcd/) is the ESP32-P4-WIFI6 with a 7" screen: Wi-Fi through an ESP32-C6, no Ethernet. Its USB-A socket for the target always carries 5 V, so the lead is an A-to-A cable with the 5 V wire cut.

![The Touch-LCD-7B from the back, with the ESP32-P4-Core module, the 15-pin camera connector, the USB-A socket and two USB-C, and from the front, its 7-inch screen.](/assets/blog/0-95-0-tailscale-with-64-machines/touch-lcd-7b.webp)

The [Touch-LCD-4B](/boards/waveshare-touch-lcd-4b/) is the 4" panel of a wall-box controller, laid out like the ESP32-P4-Module-DEV-KIT. It has an Ethernet PHY, but its pairs go to a pin header, not to an RJ45, so it runs on Wi-Fi unless a jack is wired there.

![The Touch-LCD-4B from the back, with the same module, an ESP32-C6, the 2x14 pin header and two USB-C, and its 4-inch screen in the frame of Waveshare's wall-box controller.](/assets/blog/0-95-0-tailscale-with-64-machines/touch-lcd-4b.webp)

Waveshare's pages leave the chip revision of both boards in doubt, so each has an image for rev 1.x and one for rev 3.x. The flasher asks which chip the board has.

The screens come with the boards. Without a screen, the ESP32-P4-WIFI6 and the Module-DEV-KIT are the same layouts, and both are tested.

I built both from Waveshare's schematics, and nobody has run them yet. The screens stay dark for now.

## Which board to buy

A new page on the site, [Which board to buy](/boards/buy/), says what I would get for each use, from the JetKVM Mini to a PoE board with a capture board. Only boards that have run ESP-KVM are on it.

Releases: [v.0.95.0](https://github.com/espkvm/espkvm/releases/tag/v.0.95.0), and [v.0.95.1](https://github.com/espkvm/espkvm/releases/tag/v.0.95.1) with the 7B image for rev 1.x.
