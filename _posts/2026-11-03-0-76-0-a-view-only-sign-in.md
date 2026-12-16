---
title: 0.76.0 - A view-only sign-in
description: A second password for someone who should only watch. There are also keyboard shortcuts, an Online dot that says whether frames arrive, the keys sent, the HDD LED, scroll speed and a few smaller things in the console.
tags: console, input, security
date: 2026-11-03 12:00
image: /assets/blog/0-76-0-a-view-only-sign-in/hero.webp
---

The device now has a second password, for someone who should see the screen and not touch it. The rest of the release is small console changes I had wanted for a while.

## A view-only sign-in

Settings, Security has a password for the user `viewer`. Whoever signs in with it gets the picture, the sound and the recordings. They cannot type, click, press the power button or change a setting. The console hides the buttons, and the device itself also refuses these requests. If you set a new viewer password or remove it, everyone who was watching is signed out.

![The view-only sign-in in Settings, Security.](/assets/blog/0-76-0-a-view-only-sign-in/viewer-account.webp)

The status bar shows an eye with the number of other open consoles. Click it to see their addresses and who is in control.

![2 consoles open: mine in control, and a viewer who only watches.](/assets/blog/0-76-0-a-view-only-sign-in/viewers.webp)

## Keyboard shortcuts

While your keyboard is not captured for the target, single keys open things: F for full screen, I for Input, M for virtual media, A for automation, R for recordings. Press ? for the list. It also says how to send Esc, Ctrl+Alt+Del and the Windows key to the target when your own computer grabs them first.

![The ? key shows every shortcut, and how to send Esc, Ctrl+Alt+Del and the Windows key.](/assets/blog/0-76-0-a-view-only-sign-in/shortcuts.webp)

## Paste

Some browsers will not let a page read the clipboard, for example over plain HTTP. Under Paste text there is now a box to type or paste the text into, and a button that sends it.

![A text box under Paste text, for when the browser will not read the clipboard.](/assets/blog/0-76-0-a-view-only-sign-in/paste-box.webp)

A long text takes a while at keyboard speed. Now there is a progress bar, and a Stop button in case it was the wrong text.

![A long paste shows its progress and has a Stop button.](/assets/blog/0-76-0-a-view-only-sign-in/typing.webp)

## Is the picture alive

A still screen and a dead stream look exactly the same, so the green dot next to "Online" now also shows whether frames arrive. It pulses while they do. It stays still when the computer's screen is not changing and the device sends almost nothing. It turns amber when the device says it sends frames, but none reached the tab for 4 seconds.

![The Online dot pulses: frames are arriving.](/assets/blog/0-76-0-a-view-only-sign-in/live-dot.webp)

## The keys sent

If you press F2 and the BIOS does not open, you can now check whether the key left the browser. Settings, UI, "Show the keys sent" puts the last 6 keys in the bottom bar. If F2 is there, the device sent it. If it is missing, your laptop probably took it. Keys from the on-screen keyboard, macros and paste show up too.

![The last keys sent, newest on the right: Ctrl+Alt+Del, H, I, F2, Win.](/assets/blog/0-76-0-a-view-only-sign-in/keys.webp)

## The HDD LED

You could already wire the power LED. Now you can wire the disk LED the same way, to the pin in `atx_hdd_gpio`. Next to the power button on the left a yellow dot blinks while the disk works. If the screen is black and the disk blinks, the computer is usually still booting.

![Power LED on top, the disk below it.](/assets/blog/0-76-0-a-view-only-sign-in/hdd.webp)

## Pointer and scrolling

Your own cursor over the picture can now be a small dot, or hidden, so you do not see 2 arrows on top of each other.

![Your cursor over the picture: arrow, dot or hidden.](/assets/blog/0-76-0-a-view-only-sign-in/cursor.webp)

Some computers draw a 4:3 desktop in a 16:9 mode, with black bars on the sides. Clicks there landed off the pointer, more so near the edges. "Find this screen" now handles that too, and draws where the desktop sits.

![A 960x720 desktop inside a 1280x720 picture. The rest is black borders.](/assets/blog/0-76-0-a-view-only-sign-in/borders.webp)

Scrolling with a touchpad often did nothing, and so did a mouse wheel in Firefox. Firefox reports a notch as about 48 pixels, and a touchpad sends a few pixels at a time. The console divided by 100 and rounded, which gave zero. Now small steps add up, and every notch is at least one click on the computer. Scroll speed is a setting too.

![Scroll speed in Settings, Input.](/assets/blog/0-76-0-a-view-only-sign-in/scroll-speed.webp)

## Colors in MJPEG

On rev 3.x boards MJPEG looked washed out: black came out dark grey and white a little dim. The HDMI bridge sent black as 16 and white as 235, and a browser reads a JPEG as 0 to 255. I saw it when I opened the console on the target itself, because every picture inside a picture was lighter than the one around it. The bridge now sends the full range, and H.264 says in its stream which range it uses.

## Smaller things

- On a phone, where you cannot hover, a long press on a button in a bar shows its name.
- A new page lists what the device can do: each feature, whether it is on, and a button to its settings. You open it from Settings, System.

![A long press on a phone shows the button's name.](/assets/blog/0-76-0-a-view-only-sign-in/longpress.webp)

![What this device can do: every feature on one page.](/assets/blog/0-76-0-a-view-only-sign-in/features.webp)

[Release 0.76.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.76.0)
