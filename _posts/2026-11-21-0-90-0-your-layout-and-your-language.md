---
title: 0.90.0 - Your layout, and your language
description: You can now paste text on German, French, Spanish, Nordic and other Western keyboards, Windows or Linux. You can translate the console, and I welcome help. The device can keep a language for every browser.
tags: input, console
date: 2026-11-21 22:00
image: /assets/blog/0-90-0-your-layout-and-your-language/hero.webp
---

A KVM sends key presses, and the keyboard layout set on the computer decides which letter each key gives. When you paste text, ESP-KVM has to know the key for every character on that layout. Until now it knew 5 layouts. If you pasted `yes` on a German computer, you got `zes`.

## Sixteen more layouts

German, French, Spanish, English (UK), Italian, English (US, international), Portuguese, Portuguese (Brazil), Spanish (Latin America), Swedish and Finnish, Norwegian, Danish, Polish, Belgian, Swiss German and Swiss French are new. With the 5 older ones that makes 21.

The device types accented letters the way you would, with a dead key first. On a German layout it types `é` as `´` and then `e`.

Windows and Linux do not always agree on a layout. On French, `~` is a dead key on Windows and a plain key on Linux. Each of these layouts therefore has 2 versions, and the Target OS setting picks one. If the OS is unknown, for example in a BIOS, the device types only the characters that are the same in both versions, and the console names the ones it skipped.

A script builds the tables from Unicode CLDR for Windows and from the X keyboard database for Linux, and CI checks them against both on every push.

## Picked next to the paste box

You can now choose the layout in the Input panel, next to Paste text, so it takes one click to switch it for a machine. If your own keyboard has a different layout, the console notices it from your typing and offers it once. It never switches by itself, because the layout has to match the computer you control. You may well have a Russian keyboard on your desk and a US layout on the server.

## A console in your language

You can now translate the console. Settings, UI, Language downloads a language into the browser, so each person can pick their own. A translation is a JSON file with the English text as the key. If I change a sentence later, you see it in English until someone translates it again, and never an out-of-date translation.

The device can also store one language itself. A browser with no language picked then opens the console in that language, with the sign-in page too, and this works with no internet. The same file also translates the text the device sends, like the titles and help of the settings.

The console checks a language file every time it loads it, and refuses a file that is something else. It leaves out a bad line, such as one with a placeholder the English does not have, and shows the English text there.

~~Right now the console has no translation into any language.~~ Belarusian came in [0.91.0](/blog/0-91-0-an-rk628-driver-for-hdmi-adapters/). I need help with more languages.

## Translate it into your language

If you would like the console in your language, you can translate it yourself. You do not need a device or any code. Before you start, [open an issue](https://github.com/espkvm/espkvm/issues) saying which language you are working on, so 2 people do not translate the same one. Check the open issues first: someone may already be on it.

Settings, UI, Language, Edit... opens an editor. It has every English string next to a field for its translation, and shows how much is done and what still has a problem. You see a change on the console at once, and Export saves the file.

![The translation editor: the language code and name, who translated it, how much is done, and each English string next to its translation.](/assets/blog/0-90-0-your-layout-and-your-language/editor.webp)

You can also use the editor in the [demo](https://demo.espkvm.io/). The [translations page](/translations/) lists the languages with how much of each is done, and shows each one next to the English. [TRANSLATING.md](https://github.com/espkvm/espkvm/blob/main/docs/TRANSLATING.md) explains how to send me the file when it is done. A partial one is fine too. Put your name in the file, and the console shows it under the language as "Translated by ...".

The release: [v.0.90.0](https://github.com/espkvm/espkvm/releases/tag/v.0.90.0).
