---
title: The demo is a whole fake computer now
description: The demo has its own address now. It runs the real console against a fake computer that boots, crashes and lets you update its firmware, all in your browser.
tags: demo, console
date: 2026-08-27
image: /assets/blog/the-demo-is-a-whole-fake-computer/sheep.webp
---

You can try ESP-KVM at [demo.espkvm.io](https://demo.espkvm.io/) without hardware, a sign-up or an install. It is one page of about 300 KB that opens straight into the console.

The console is the real one, the same code the firmware serves, built from the same repository. The device underneath it is faked. The page intercepts the calls the console makes and answers them itself, with data captured from a live board.

Behind those answers is a simulated computer: a state machine with stages, a clock, and an 80x25 character screen with the same geometry the firmware reports for a real UEFI console.

When you open the page, the computer is in the middle of its POST and then stops at "No boot device found". The screen tells you to pick an image under Media. When you choose one, the console writes the same setting that mounts a disc on a real device, and Reset boots it. The prompt takes the keys you type. If you do nothing for 15 seconds, the demo picks an image itself. It stops doing that for good once you do anything.

There are 4 things to boot, and each one fails in its own way:

- **HalfOS Life** is a shell. Type `startx` and the pointer constellation comes up. Type something unwise at the prompt and you get a kernel panic with a call trace.
- **Sheeps XP** has flat hills, walking sheep and a taskbar, and is the picture above. The flock gathers round the pointer once you have taken control, and grazes when you leave it alone. Click the black sheep and the computer stops with `BLACK_SHEEP_NOT_RESPONDING`, wool.sys, "contact your shepherd".
- **Pear OS** shows a smiling computer, then a progress bar that sticks at 90%, then a desktop with a dock. One tile in that dock tells you to restart your pear.
- **memtest** is a memory test that never finishes, with a pass counter climbing until it finds a one-bit failure.

I made every crash screen text on purpose, so Select and Copy light up on them and work, with real characters to read.

You can run a firmware update from start to finish too. The demo serves its own manifest, offers a newer version, and streams an image of the right size in chunks so both progress bars move. Then every call fails for 7 seconds while the "device" restarts, and it comes back on the new version.

While building this I found 2 bugs in the released console. When the device refused an image, the console stayed stuck behind its own full-screen overlay and you had to reload the page. The console also read every keyboard report as a fresh press, so 2 overlapping keys repeated a letter, which happens when you type fast.
