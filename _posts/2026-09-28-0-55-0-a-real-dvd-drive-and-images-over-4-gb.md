---
title: 0.55.0 - a DVD drive that acts like one, and images over 4 GB
description: The virtual drive now answers the commands only an optical drive has, and an exFAT card takes a full DVD installer. Recordings over 2 GB show the right size and seek again.
tags: storage
date: 2026-09-28 12:00
---

## A drive that acts like a drive

The device already served an `.iso` as a CD-ROM, with the right device type and 2048-byte blocks. But it refused every command that only an optical drive has: the table of contents, the drive's profile, "a disc was inserted". UEFI and Linux booted anyway. Windows, macOS and some firmware ask those questions first.

Now the drive answers them. An image above 900 MB shows up as a DVD, a smaller one as a CD. A Linux computer sees a DVD drive with a disc in it. I have not tried Windows or a BIOS boot yet.

## Images over 4 GB

A full DVD installer is 5 to 8 GB. exFAT allows such a file, and the code that reads it for the computer was 64-bit already. The upload was not, because the web server reads a body's length as 32 bits. So the console now sends a big file in 2 GB parts, and the device adds each one to the end of the file. I uploaded a 4.5 GB image. It went up in 3 parts, and the computer the device is plugged into read it back with the same md5.

## Recordings over 2 GB

I looked for other 32-bit places and found one in the file system's seek. It counted in a signed 32-bit number, so past 2 GB the position went negative. A recording can grow to 3.9 GB, and past 2 GB it showed a negative size in the list and you could not seek in the player. Adding a part to an upload would have been worse: the file system took the negative number as a huge offset and tried to grow the file to it. The device reads files and sizes in 64 bits now.

[Release notes on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.55.0)
