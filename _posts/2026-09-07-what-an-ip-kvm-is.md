---
title: What is an IP-KVM? Remote control of a computer from the BIOS up
description: An IP-KVM is a small box on the computer's video and USB ports. It gives you the screen, the keyboard and the mouse in a browser, even when the computer is stuck, has no system or is switched off, and remote desktop cannot connect.
tags: explainer, hardware
date: 2026-09-07
image:
---

**An IP-KVM is a small box that gives you another computer's screen, keyboard and mouse over the network, in a browser.** It plugs into the computer's video output and a USB port, so you do not install anything on the computer. It keeps working when remote desktop cannot: in the BIOS, at a boot menu, on a computer that does not start, or with no operating system at all.

Most people know remote desktop, where you sit at one computer and see the screen of another one. It is very useful, but it needs the far computer to be working, with its operating system running and its network up.

When something goes wrong, you do not have that. The computer stops at a black screen with a short message and waits for someone to press a key. It shows the setup screen and stays there. The system does not start, or the disk is empty and needs a new system, or the computer is off. In all of these cases there is nothing running that remote desktop could talk to, so you get in a car, or you ask someone by phone to press buttons for you.

## The idea

An IP-KVM solves this with hardware.

You plug the box into the video output of the computer and into one of its USB ports. There is nothing to install or set up on the computer.

The computer now thinks that a screen and a keyboard are connected to it, and it cannot tell that they are not real. The box takes the picture and sends it over the network, and you open it in a browser on your phone or laptop. What you type in that browser goes back to the computer as key presses.

![A computer with a small box on its video and USB. The box sends the picture to a browser, and the keys come back the same way.](/assets/blog/what-an-ip-kvm-is/what-it-is.svg)

The name is old and not very friendly. KVM means keyboard, video, mouse, the 3 things such a box carries. IP means it does this over the network.

The box needs nothing from the operating system, so it does not matter whether the computer runs Windows, Linux or nothing at all. It also works while the computer is still starting up, when remote desktop cannot show you anything.

## Servers have had this for years

Real servers come with this built in. Different makers give it different names, such as iDRAC, iLO or IPMI, but it does the same job: you can reach the machine when its system is dead. People who work in data centres take it for granted.

2 things kept it out of everyday use. It was built only into expensive server hardware, and the separate boxes that do the same for a normal computer cost several hundred euros or more. Now it is cheap.

## When it is useful

Here are the situations people describe.

**Your parents live in another city, or another country.** Their computer breaks now and then. Usually the fix is small: press a key, choose a different start option, undo a bad update. Over the phone it takes an hour, and sometimes it cannot be done at all. With a box on their computer, you open a browser and do it yourself in 2 minutes. They do not have to touch anything.

![You at your computer, and the two of them at theirs. The same picture is on both screens, and you are the one pressing the keys.](/assets/blog/what-an-ip-kvm-is/helping.svg)

**You keep a computer at home that nobody sits at.** It may be a small server in a cupboard, or a machine that stores films, backups or your photos. It has no screen and no keyboard, and it stands in a place that is hard to reach. It works for months, and then one day it does not answer. Without a screen you cannot even see why. Put the same box on a shelf beside it and you can.

![A server on a shelf in a cupboard, with the box beside it, reached from a browser.](/assets/blog/what-an-ip-kvm-is/the-cupboard.svg)

**Your home is automated.** The lights, the heating and the front door all go through one small computer. When it stops, they all stop, and you may be away from home. If it will not start, the usual remote tools have nothing to talk to. The box does not need it to be running: it shows what the computer shows and types what you type, from the first second.

![A house where the lights, the heating and the lock all run through one small computer, with the box beside it.](/assets/blog/what-an-ip-kvm-is/the-house.svg)

**You need to install a system from far away.** The box can also pretend to be a USB stick. The computer sees a system image on the box's memory card as if you had walked over and plugged a stick in. So you can install a fresh system on a machine with an empty disk, in another building, without anyone going there.

One card holds several images, and in the console you pick which one the computer sees. You can add another image later from the browser. ESP-KVM can also use an image from a web server or from the computer you opened the console on.

![The disk images sit on the card inside the box. The one you pick is what the computer finds on its USB port.](/assets/blog/what-an-ip-kvm-is/an-image-from-away.svg)

**The computer is switched off.** A screen and a keyboard are of no use then. Connect 2 thin wires from the box to the power pins on the computer's board, and the button in the browser does what the button on the case does. Many computers can also be woken over the network, and the box can do that too.

![2 thin wires from the box to the power pins on the board, and a power button in the browser.](/assets/blog/what-an-ip-kvm-is/switched-off.svg)

**You have a machine somewhere you cannot easily reach.** It may be in a workshop, in a summer house, or a rented server in another country. It may be an old computer that runs one program and must not be touched. In all of these, getting to it costs more than fixing it.

![2 homes, far apart, with the box on the computer in the far one.](/assets/blog/what-an-ip-kvm-is/far-away.svg)

## What it is not

It does not replace remote desktop. When the far computer is healthy, use remote desktop: it is faster and sharper, and it can move files. An IP-KVM is for when there is nothing on the far machine left to connect to.

ESP-KVM carries the sound too, since [0.67.0](/blog/0-67-0-sound-from-hdmi/). It cannot repair broken hardware. It lets you see the screen and press the keys as if you were standing in front of the machine.

## One warning

This box has full control of a computer. Anyone who reaches it can do anything to that machine, so do not put it directly on the internet.

Keep it on your home network and reach it through a VPN, which is a private tunnel to your own network. ESP-KVM has WireGuard, AmneziaWG and Tailscale built in, so you need no extra equipment, and it takes about 10 minutes to set up.

## What it takes to build one

You need 2 small boards and one flat cable, and you do not have to solder. One board is the computer that does the work. The other turns the video signal into something it can read. Connect them, plug the pair into the machine you want to reach, and flash the firmware from a web page. You do not install anything on your own computer either.

The [quick start](https://github.com/espkvm/espkvm#quick-start) has the parts list and the steps. The whole thing is open source: you can read every line of it, change it, and build it yourself.
