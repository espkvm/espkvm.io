---
title: 0.81.0 - Recordings and screenshots go to your NAS
description: The device sends recordings and screenshots to a WebDAV folder, such as Nextcloud or a NAS share, when you press Upload or as soon as it saves them. A new table sets which notification goes where.
tags: recording, notifications, console
date: 2026-11-10 22:00
image: /assets/blog/0-81-0-recordings-go-to-your-nas/hero.webp
---

The device keeps recordings, clips and screenshots on its microSD card, and until now you had to download them through the console. It can now send them to a folder of yours.

## Where they go

You can use any WebDAV server: Nextcloud, ownCloud, the WebDAV share on a Synology or QNAP, or Apache or nginx with the module on. Set the folder, a user name and a password in Settings, Video, Upload, and press Check the folder. The device makes a folder named after itself there, with VIDEO and SCREENSHOTS inside, so several devices can share one folder.

On Nextcloud the address looks like `https://cloud.example.com/remote.php/dav/files/you/espkvm/`, and you should use an app password, which you make under Settings, Security.

## By hand

Each file in the recordings panel has an Upload button, and Upload all sends the whole tab, oldest first. The device sends one file at a time, and the panel shows the progress under each one. Cancel stops the current file and the ones still waiting. The subtitles go together with their recording.

![The recordings panel sending 3 screenshots.](/assets/blog/0-81-0-recordings-go-to-your-nas/panel.webp)

The device reads a file from the card in small pieces while it sends it, so a 4 GB recording needs no more memory than a screenshot. On my bench, over plain http on the local network, a 21 MB recording took 3.4 seconds.

## Without a click

In the second table in the same section you pick what the device uploads by itself: recordings, clips saved by hand, dashcam clips, screenshots and timelapses. It sends each file of a ticked kind as soon as it is saved on the card.

![Dashcam clips and screenshots set to go on their own.](/assets/blog/0-81-0-recordings-go-to-your-nas/auto.webp)

I wanted this for the dashcam. If the machine in the closet shows a stop screen at night, the dashcam saves the minutes before it, and by the morning the clip is on the NAS. You have the clip even if the device dies after that.

If the server does not answer, the whole queue waits. The device tries again after half a minute, then doubles the wait each time, up to 10 minutes. It keeps the list of waiting files on the card, so you do not lose it in a restart or a power cut. While someone watches the picture, an upload slows down to about 1 MB/s to leave the card and the network to the live video.

## Notifications: what goes where

Settings, Notifications now has a table with a row per event and a column per channel: Telegram, a webhook and the browsers that signed up for notifications. For example, your phone can get only the Tailscale key reminder while Telegram gets everything. Your old settings for a watched phrase, a blank screen and dashcam clips carry over into the table. The new [Telegram page](/integrations/telegram/) explains how to make a bot for it.

## Also in this release

- In full screen with the keyboard lock on, Esc goes to the computer you control, so vi and other programs that need it work. Hold Esc to leave full screen. This works only in Chrome and Edge.
- H.264 could drop to MJPEG until a restart on a device that had run for a long time. The encoder rebuild checked the wrong kind of free memory. It now checks the right one, and keeps the old encoder when there is no room.
- When frames stop arriving, the log now says whether the capture board still sends anything over the ribbon cable.

[0.81.0 on GitHub](https://github.com/espkvm/espkvm/releases/tag/v.0.81.0)
