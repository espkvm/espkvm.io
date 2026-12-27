---
title: Waveshare HDMI to CSI Adapter (B)
family: Waveshare
kind: capture
status: untested
order: 40
role: The capture, RK628H, not tested yet
description: Waveshare's HDMI to CSI adapter with a Rockchip RK628H, for an ESP32-P4 IP-KVM. ESP-KVM has a driver for it, not yet tested on hardware.
summary: Waveshare's adapter with a Rockchip RK628H. The driver is written but has never run on one.
bridge: RK628H
spec.Bridge: Rockchip RK628H
spec.Input: HDMI
spec.15-pin ribbon: no; a 22-to-15-pin ribbon for a board with the wide connector
spec.22-pin ribbon: yes (0.5 mm, the Pi 5 kind)
spec.24-pin ribbon (M5Stack): no
spec.ESP32-P4: rev 3.x; rev 1.x with MJPEG only from 0.91.1 (the chip sends only YUV422)
spec.HDMI audio: I2S, wired to the P4 like the C790's; never tried
spec.HDMI-CEC: through the chip's own controller, if the board wires the pin; never tried
link.Waveshare product page: https://www.waveshare.com/hdmi-to-csi-adapter-b.htm
link.AliExpress: https://s.click.aliexpress.com/e/_c3HfCJtq
photo: board.webp
photo_style: product
---

**Not tested on hardware. It may not work.** I do not have this board. I wrote the driver from what Rockchip's own Linux driver does, and every image from 0.91.0 on has it. Plug the adapter in and the firmware looks for it by itself, after the TC358743 and the LT6911D. To make it work I need the log lines tagged `rk628`, from start-up to plugging a source in.


## Good to know

- **MJPEG only on a rev 1.x ESP32-P4, from 0.91.1.** The RK628 sends only YUV422, and before chip rev 3.0 the H.264 encoder needs RGB. The same path, tried with a TC358743 sent to YUV422, gives about 7 fps at 1080p.
- **2 lanes, 1080p.** The chip sends at 1296 Mbit/s on 2 lanes, which carries 1080p60. It scales a faster source, such as 4K, down to 1080p.
- **The same chip as the Radxa adapter and the WarpKVM boards**, so one driver covers all three.
