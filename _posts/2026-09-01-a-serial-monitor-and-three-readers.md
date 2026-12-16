---
title: A serial monitor, and readers for firmware images, panics and EDIDs
description: A serial monitor that needs no terminal, and 3 readers for firmware images, panic dumps and EDIDs. They run in the browser and upload nothing.
tags: diagnostics, console, update
date: 2026-09-01
redirect_from: /blog/tools-that-answer-the-question/
image:
---

For every hard bug in this project I have had to ask the same 3 questions. *What does the serial log say?* *Which image is actually on the board?* *What did the panic say, exactly?* Each one costs a day of waiting, and you already have each answer on your disk with no easy way to read it.

So the site now has 2 pages that read it for you. Neither uploads anything: what you drop is opened in the browser and goes no further.

**[The serial monitor](/serial/)** talks to the board over USB and prints its log. You do not install a terminal or look for a driver, and a Save button gives you a file to attach to an issue. The monitor only listens. It clears DTR and RTS the moment the port opens, because setting those lines is what holds a board in reset or drops it into the ROM loader.

**[The tools page](/tools/)** has 3 readers.

Drop a firmware image on the first and it says which version it is and **which silicon it will boot on**. The 2 ESP32-P4 families refuse each other's images, and when "the board just sits there" that is almost always the reason. It reads a merged image too, finding the application wherever the partition table put it.

The second decodes a panic. Give it the dump and the `-symbols.zip` from the release that was running, and it names every address that lands in a function, so you get a readable stack. I tested it against a real report: the dump in issue #22 comes back as `mbedtls_ssl_write_record +0xb6`, which is exactly the crash that 0.41.1 fixed.

The third reads an EDID and marks every mode the capture path cannot carry. 2 MIPI lanes at 972 Mbit/s carrying RGB888 stop at about 81 Mpixel/s, and a mode above that gives you a black screen.
