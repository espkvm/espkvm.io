---
title: 0.83.1 - Power on over USB, and a menu on the screen
description: ESP-KVM can wake a sleeping PC the way a keyboard key does, so it works on a box with no ATX wires. The buttons on the box open a menu on the status screen. You can set up both buttons on the JetKVM Mini, and turn square screens in quarters.
tags: power, display, jetkvm
date: 2026-11-13 23:00
---

This small release is mostly for boxes like the JetKVM Mini that have no wires to the PC's power button.

## Power on over USB

A USB keyboard can wake a sleeping PC with a key press. ESP-KVM now sends the same wake signal. You can send it from the power menu, the "No signal" screen, the buttons on the box, a schedule or Home Assistant. The API call is `POST /api/v1/power/usb`.

It wakes a PC that is asleep, if the PC allows wake over USB. A PC that is fully off turns on only if its BIOS has an option like "Power On by USB Keyboard" and keeps the USB port powered when off. In Windows, Fast Startup has to be off for that.

## A menu on the status screen

Set a button's press or hold to "menu on the screen" in Settings, Buttons. A short press then goes to the next item and a hold picks it. The menu has power on over USB, Wake-on-LAN, the ATX buttons, a screenshot, a dashcam clip, screen off, the network mode and a restart. Reset, force off, a restart and a network change ask for a second hold. The screen says whether the action worked, and why not if it did not. The menu works on every status screen ESP-KVM drives.

## The JetKVM Mini

You can now set up both side buttons on the Mini. The top one still flips the status pages and turns the screen off. The bottom one opens the menu, and still resets the password if you hold it at start-up.

## Square screens turn

You can now turn the picture on the round GC9A01 and the Mini's ST7789 in quarters, for a box that stands on its side. In Settings, Display, Turned, choose upright, 90° either way or upside down. A screen you had set upside down stays that way.

## A backup goes back from the flasher

The [web flasher](/flash/) could already save the whole flash before the first install. Now it can also write that backup back: pick the file under "Install a file: another version or a backup". The device is then as it was when you saved it, with the same settings. On a JetKVM Mini you can go back to JetKVM's own firmware this way.

The full list is in the [changelog](https://github.com/espkvm/espkvm/blob/main/CHANGELOG.md).
