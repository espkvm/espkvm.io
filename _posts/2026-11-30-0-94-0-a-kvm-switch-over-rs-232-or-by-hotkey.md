---
title: 0.94.0 - A KVM switch over RS-232 or by its hotkey, and SparkFun boards
description: ESP-KVM can now pick the machine on a KVM switch through the switch's RS-232 port or by typing its hotkey. I added images for both SparkFun IoT RedBoard ESP32-P4 boards and fixed a dashcam restart loop. The device also recovers a TC358743 that resets on its own, and asks for 500 mA on the USB port.
tags: power, hardware, boards
date: 2026-11-30 21:00
image: /assets/blog/0-94-0-a-kvm-switch-over-rs-232-or-by-hotkey/hero.webp
---

With a KVM switch you can control several machines from one ESP-KVM. Until now the device could pick the machine in 2 ways: a wire on the switch's select button, or TESmart's commands over the network. I added 2 more, which ekozan asked for in [#107](https://github.com/orgs/espkvm/discussions/107). You can find them in Settings > Power > KVM switch.

## Over RS-232

Rack switches often have an RS-232 control port. Its signals are ±12 V, so you need a MAX3232 module in between. Connect its TTL side to the device, and TX, RX and ground to the switch.

For a TESmart switch the device sends the same 6 bytes it sends over the network, at 9600 baud. If you wire RX, it also asks which machine is on, so the console shows a change you made with the switch's own buttons. The HKS801-E23 from #107 takes these commands.

For any other switch, copy the command from its manual. `{n}` is the machine number, `{nn}` is the same in 2 digits, and `\r` is Enter. If the switch wants `sw i02` and Enter for the second machine, enter `sw i{nn}\r`. The device gets no answer from such a switch, so the console shows the machine it asked for last.

The serial console to the computer has its own port, so you can use both at once.

## By hotkey

Most cheap switches have no control port. You switch them with a hotkey on the keyboard, often Scroll Lock twice and the number. ESP-KVM works as a keyboard, so it can type that: `scrolllock scrolllock {n}` by default, or `ctrl+alt+{n}` for Ctrl, Alt and the number.

Many switches read hotkeys only on their keyboard port. You have to plug the device in there, and the virtual drive does not work through that port. Some switches also accept only a plain keyboard. They ignore the device, because it is a keyboard, mouse and disk in one.

You pick the machine in the Power menu as before. You can also switch with buttons on the box, schedules, MQTT and `POST /api/v1/power/switch`.

## SparkFun IoT RedBoard ESP32-P4

This release has images for both models, [PoE](/boards/sparkfun-p4-poe/) and [Wi-Fi](/boards/sparkfun-p4-wifi/). Both are rev 3.x with 32 MB of PSRAM, and the C790's 22-pin ribbon plugs straight into the camera connector. I built them from SparkFun's open schematics.

![Left the PoE board: an RJ45 jack with the PoE module next to it. Right the Wi-Fi board: an ESP32-C5 module in that place, with its own BOOT and RST buttons.](/assets/blog/0-94-0-a-kvm-switch-over-rs-232-or-by-hotkey/boards.webp)

Each board needed something new in the firmware. The PoE board has no separate 50 MHz clock for its Ethernet PHY. The P4 makes the clock on GPIO 23, and the board feeds it back to the clock input on GPIO 32. On the Wi-Fi board the enable line of the C5 co-processor goes through a transistor, so a high pin holds the C5 in reset, the opposite of what esp-hosted expects. The firmware pulses that pin itself before Wi-Fi starts.

## Fixes

- **Dashcam restart loop.** With the dashcam on and clips kept in memory (the default), the device restarted about every half a minute once it began to save a clip, for example after the screen stayed one colour for 30 s. The task that watches for those events ran out of stack while it wrote the clip's first file. This happened on an M5Stack PoE-P4.
- **A TC358743 that resets on its own.** After a reset, for example when its supply voltage dips, the HDMI chip has its default values again: no EDID, hotplug low, CSI off. The computer then saw no monitor, and you had no picture until the device restarted. The device now checks a register it always sets. If the register has its default value again, the device sets the chip up from scratch, and the computer sees the monitor again, as if you had replugged the cable.
- **500 mA.** The device used to ask the computer's USB port for 100 mA. Boards powered from that port, such as the JetKVM Mini, need more once video and the network run. Now it asks for 500 mA, the most a USB 2.0 port gives.

Release: [v.0.94.0](https://github.com/espkvm/espkvm/releases/tag/v.0.94.0).
