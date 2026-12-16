---
title: 0.98.0 - The device speaks MCP, so Claude Code can use it directly
description: ESP-KVM now has an MCP server built in, at /mcp. An AI agent such as Claude Code can read the computer's screen, wait for words on it and, if you allow it, type and press the power button. You install nothing.
tags: api, agents, security
date: 2026-12-10 21:00
image: /assets/blog/0-98-0-the-device-speaks-mcp/hero.webp
---

## MCP on the device

MCP is a protocol that gives tools to an AI agent such as Claude Code. Until now ESP-KVM supported it through a separate program, [espkvm/mcp](https://github.com/espkvm/mcp), a small Python server on your computer that turned MCP calls into calls to the device's REST API. It worked, but you had to install Python, set up the program and keep it running next to the agent.

To make this simpler, I moved MCP into the firmware. The device now answers MCP calls itself, at `/mcp`. You install nothing and add the device to the agent by its address.

## Setting it up

MCP is off by default, and stays off until you do both of the first 2 steps.

1. In the console open Settings, Security, and turn on Agent REST API.
2. Below it, in Agent token (MCP), tick what the agent may do, and press Create a token. Every token can read the screen. Typing and power have separate boxes.
3. The console shows the token once, with the command that adds the device to Claude Code:

```
claude mcp add --transport http espkvm https://espkvm.tail1234.ts.net/mcp --header "Authorization: Bearer <token>"
```

The agent checks the certificate. Over Tailscale the device has a real one from Let's Encrypt, so the command uses the Tailscale name when there is one. On the local network, give the agent the device's own CA first, from Settings, Security, Device certificate.

## What the agent can do

With no boxes ticked, the agent can only look:

- **read_screen**: the screen as exact text, on a BIOS, a boot loader or a console. The device reads it from the character grid and does not use OCR, so the agent gets the exact text or none.
- **screenshot**: a picture, for screens that are pictures. With `x`, `y`, `width` and `height` the agent gets only that part of the screen, at full resolution. It can look at the whole screen first and then read the small print in one corner.
- **wait_for_screen_text**: waits until some words appear, then returns the screen. The agent can wait for a menu this way and does not have to guess the number of seconds.
- **device_status**: the video mode, the codec, the firmware and the device profile.

With the keyboard box ticked it can also press keys, type text, click, move the pointer and pick a device profile. With the power box it can press the power button, hold it, reset the target and send Wake-on-LAN.

The agent does not see the tools its token does not allow.

## What it cannot do

- The token works only for `/mcp`. With it the agent cannot open the console, change a setting or read files.
- Nothing works while Agent REST API is off.
- The device keeps only a hash of the token, and shows the token once. A new token replaces the old one. The reset button at start-up clears the token together with the password.
- A page on another site cannot use MCP through your browser, because the device refuses requests that a browser marks as coming from another site.
- The device writes power and profile changes made over MCP to its log.

I suggest you start with no boxes ticked and let the agent only watch. Tick the boxes when you know what you want it to do.

The Python program is now deprecated. It still works with older firmware, but I will not add new tools to it.

Release: [v.0.98.0](https://github.com/espkvm/espkvm/releases/tag/v.0.98.0).
