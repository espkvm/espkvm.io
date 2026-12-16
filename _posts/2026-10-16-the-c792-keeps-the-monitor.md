---
title: The Geekworm C792 - capture that keeps the monitor
description: The C792 is a TC358743 capture board with an HDMI pass-through, so the computer keeps its own monitor while ESP-KVM captures the same picture. It is in the catalog now, with a note on the one setting to watch.
tags: hardware
date: 2026-10-16 12:00
image: /boards/c792/board.webp
image_alt: The Geekworm C792 board, with HDMI in and out on one edge and the camera connector on the other.
---

The C790 takes the computer's HDMI output, and no monitor gets the picture. That is fine for a server in a rack, but less so for a desktop that someone also sits at. The [Geekworm C792](/boards/c792/) has a second HDMI port. A GSV2001 splitter sends the picture to the TC358743 and to the monitor at the same time.

Behind the splitter is the same TC358743 as on the C790, so ESP-KVM needs no changes to use it. The board takes both ribbons, the 15-pin and the 22-pin, and needs its own 5 V supply.

One thing works differently. With a monitor on the pass-through, the computer reads the monitor's EDID and does not see the one ESP-KVM writes, and a modern monitor asks for 1080p60. 2 CSI lanes carry about 81 megapixels a second, and 1080p60 needs 124, so the picture stays dark and the console says the mode is too fast. Set the computer to 1080p30 or 720p60 and it fits. Without a monitor, the computer gets the EDID from ESP-KVM and picks a mode that fits by itself.

The splitter scales a 4K source down to 1080p at the same refresh rate, so 4K30 works and 4K60 is too fast for the same reason.

[The C792 in the catalog](/boards/c792/)
