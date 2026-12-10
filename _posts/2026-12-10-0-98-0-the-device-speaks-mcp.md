---
title: 0.98.0 - The device speaks MCP, so Claude Code can use it directly
description: ESP-KVM is an MCP server itself now, at /mcp. An AI agent such as Claude Code reads the target's screen, waits for words on it and, if you allow it, types and presses the power button, with nothing to install.
tags: api, agents, security
date: 2026-12-10 21:00
image: /assets/blog/0-98-0-the-device-speaks-mcp/hero.webp
---

## MCP on the device

MCP is how an AI agent such as Claude Code is given tools. Until now ESP-KVM supported MCP through a separate program, [espkvm/mcp](https://github.com/espkvm/mcp): a small Python server you ran on your computer, which turned MCP calls into the device's REST API. It worked, but it meant installing Python, setting up the program and keeping it running next to the agent.

I moved MCP into the firmware to make it simpler for anyone who wants to use it. Now the device does it itself, at `/mcp`. There is nothing to install: you add the device to the agent by its address.

## Setting it up

It is off by default, and stays off until you do both of the first two steps.

1. In the console open Settings, Security, and turn on Agent REST API.
2. Below it, in Agent token (MCP), tick what the agent may do, and press Create a token. Reading the screen always comes with the token. Typing and power are separate boxes.
3. The console shows the token once, with the command that adds the device to Claude Code:

```
claude mcp add --transport http espkvm https://espkvm.tail1234.ts.net/mcp --header "Authorization: Bearer <token>"
```

The agent checks the certificate. Over Tailscale the device has a real one from Let's Encrypt, so the command uses the Tailscale name when there is one. On the local network, give the agent the device's own CA first, from Settings, Security, Device certificate.

## What the agent can do

With the token alone it can look:

- **read_screen**: the screen as exact text, on a BIOS, a boot loader or a console. It is read from the character grid, not recognised, so the agent gets the exact text or none.
- **screenshot**: a picture, for screens that are pictures. With `x`, `y`, `width` and `height` it takes only that part of the screen, at full resolution, so the agent can look at the whole screen and then read the small print in one corner.
- **wait_for_screen_text**: waits until some words appear, then returns the screen. The agent waits for the menu itself, not for a guessed number of seconds.
- **device_status**: the video mode, the codec, the firmware and the device profile.

With the keyboard box ticked it can also press keys, type text, click, move the pointer and pick a device profile. With the power box it can press the power button, hold it, reset the target and send Wake-on-LAN.

A tool the token does not allow is not offered to the agent at all.

## What it cannot do

- The token reaches `/mcp` and nothing else. It cannot open the console, change a setting or read files.
- Nothing works while Agent REST API is off.
- The device keeps only a hash of the token, and shows the token once. Making a new one replaces the old. The reset button at start-up clears it with the password.
- A page on another site cannot use it through your browser: the device refuses requests that a browser marks as coming from elsewhere.
- Power and profile changes over MCP go to the device log.

Start with the token alone and let the agent watch. Tick the boxes when you know what you want it to do.

The Python program is deprecated now. It still works with older firmware, but it gets no new tools.

Release: [v.0.98.0](https://github.com/espkvm/espkvm/releases/tag/v.0.98.0).
