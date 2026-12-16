---
title: 0.49.1 - microSD on every board, and a faster virtual drive
description: Every board with a card slot now turns on the slot's regulator, and the computer reads the virtual drive at 9 MB/s instead of 5.6. When you swap the image, the computer sees the new one and you do not have to re-plug the cable.
tags: storage, media, hardware
date: 2026-09-16
---

In the last post I wrote that the microSD card was slow because the firmware never switched on the regulator that powers the slot's pins. I had proved it only on the 2 boards on my desk. 9 more boards have a card slot, and I did not know how they were wired.

## They are all wired the same way

I read the schematics of the NANO, the NANO-WIFI6-DB, the WIFI6, the WIFI6-DEV-KIT, the Module-DEV-KIT, the WIFI6-POE-ETH, the Guition M3-Dev, the FireBeetle 2 and the VIEWE P4-Pi. On all of them the chip's LDO 4 feeds the slot's pins, the same as on the Function EV and the P4-ETH. They all start at 40 MHz now, and the ones with a rev 1.3 chip can write to the card as well.

I have only read the schematics and have not run this on any of those 9. The risk is small: when a card cannot keep up, the device steps the clock down by itself, to 20, 10, 4 and 2 MHz, and the Media panel shows where it settled. Before this, they all ran at 4 MHz whether they needed to or not.

Nothing changes for the M5Stack Unit PoE-P4, which has no card slot.

## The target reads the drive faster

USB asks for 4 KB at a time. Sending a new command to the card for every 4 KB took longer than moving the data. Now, when a read follows on from the last one, the device takes 256 KB off the card at once and answers the next requests from that.

| | Before | After |
|---|---|---|
| Whole card, read by the target | 5.6 MB/s | 9 MB/s |
| An image file, read by the target | 5.7 MB/s | 7.5 MB/s |

The numbers are the same on the Function EV and the P4-ETH. A write drops the buffer, so the target never reads a block it has just overwritten.

## Swapping the image reaches the target

When you chose another image, or handed over the whole card, nothing visible happened until you pulled the USB cable and put it back. The target went on reading the old disk at the old size. SCSI has a way to say that the medium changed, and the device never sent it. Now it does, and the target picks up the new size and partitions in a couple of seconds.

## Sign out, where you can find it

The Sign out button was in Settings, under Security. It is now on the rail on the left, under the gear, and it asks you to confirm first.

[Release 0.49.1 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.49.1)
