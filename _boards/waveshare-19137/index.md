---
title: Waveshare HDMI to CSI Adapter
family: Waveshare
kind: capture
status: tested
order: 20
role: The capture, community-tested
summary: The same TC358743 bridge on Waveshare's board, with a full-size HDMI input.
bridge: TC358743
spec.Bridge: Toshiba TC358743
spec.Input: full-size HDMI
spec.15-pin ribbon: yes (1.0 mm, the Pi 4 kind); it also powers the board
spec.22-pin ribbon: no; the P4-ETH needs a 15-to-22-pin ribbon
spec.24-pin ribbon (M5Stack): no
spec.HDMI out: no
spec.Size: 45 x 30 mm
spec.HDMI-CEC: same chip as the C790; not tried on this board
spec.Measured: 1080p H.264 at 23 fps on the WIFI6-POE-ETH
link.Waveshare product page: https://www.waveshare.com/hdmi-to-csi-adapter.htm
link.AliExpress: https://s.click.aliexpress.com/e/_c4TkXX1m
link.Waveshare wiki page: https://www.waveshare.com/wiki/HDMI_to_CSI_Adapter
photo: board.webp
photo_style: product
---

This is Waveshare's product 19137. The firmware treats it exactly like the C790.

It has only the wide 15-pin connector. For a board with the narrow 22-pin one, such as the [ESP32-P4-ETH](/boards/p4-eth/), you need a 15-to-22-pin ribbon, the kind sold as a Raspberry Pi 5 camera cable. A user confirmed the adapter on the ESP32-P4-WIFI6-POE-ETH: 1080p over H.264 at 23 fps.
