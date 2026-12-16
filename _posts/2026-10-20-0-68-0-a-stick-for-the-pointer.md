---
title: 0.68.0 - A stick for the pointer
description: Move the computer's pointer with a stick, on a phone or with a game controller. Recordings get their sound from the same Opus encoder as the console, and Find this screen now finds the right place.
tags: input, console, audio, recording
date: 2026-10-20 21:00
image: /assets/blog/0-68-0-a-stick-for-the-pointer/hero.webp
---

On a phone the touch mode works like a laptop touchpad: you drag, and the computer's pointer follows the finger. To cross a big screen you have to swipe a lot. In 0.68.0 there are 2 more ways to move the pointer, both off until you turn them on.

## A stick on the screen

Turn on Stick in the touch controls. Put a finger down anywhere on the picture, and a stick appears under it. Push the finger away from that point and the pointer moves. A little off centre is slow and exact, and far off is fast. The pointer keeps going while you hold the finger off centre, and the stick disappears when you let go.

Taps, long press and 2-finger scroll and zoom work as before. The stick works with a mouse too: hold the left button and drag.

## A game controller

Plug a controller into the computer or phone you watch from, and a new button appears under the picture. With it on, the left stick moves the pointer and the right stick scrolls. The bottom face button is the left click (hold it to drag), the right one is the right click and the left one is the middle click. The right shoulder button slows the pointer down while you hold it. The cross sends the arrow keys, Start is Enter and Back is Esc.

This is for a sofa and a TV, or for a phone in a controller grip. Relative sensitivity in Settings -> Input sets the speed for both the controller and the on-screen stick. If the controller already goes to the target as a USB gamepad, it stays a gamepad.

## Sound in recordings

In 0.67.0 the console got the computer's sound as Opus, and recordings got it as AAC from a second encoder. With both on, the 2 encoders took a big part of the CPU, and the picture lost a few frames a second. Now there is one Opus encoder, and the recording takes its sound from it.

Recordings and dashcam clips now have stereo sound, in the .ts and in the MP4. VLC and ffmpeg play both. Recordings made with 0.67.0 keep their AAC and still play in the console and convert to MP4.

## Find this screen

If the computer has 2 monitors, the absolute pointer covers the whole desktop, and Settings -> Input -> Several screens -> "Find this screen" works out where the captured screen sits.

![The drawing under Several screens: the whole desktop dashed, this screen in blue. The dots are where Find this screen sends the pointer.](/assets/blog/0-68-0-a-stick-for-the-pointer/screens.webp)

It got this wrong about half the time. On a slow picture it took the cursor from the step before, a button that lit up under the pointer moved the result, and a clock in the taskbar counted as a cursor.

Now each step waits until its own move shows up and the picture goes still. At each point the pointer moves a few pixels to the right, and the cursor is the only thing that changes between those 2 pictures. Before it starts, it watches the still screen for a second and a half and leaves out whatever changes on its own. It takes longer now, about half a minute.

## One more thing

With Offer firmware updates on, the console tells check.espkvm.io once a day a random id of the device, its board and its version, so I can see how many devices are in use. The id is not taken from the hardware, and a settings reset makes a new one. The device itself sends nothing.

[Release 0.68.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.68.0)
