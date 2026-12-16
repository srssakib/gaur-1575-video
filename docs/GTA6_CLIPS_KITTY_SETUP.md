# GTA 6 Clips Kitty setup

This repository now documents the GTA 6 Clips Kitty integration under
`plugins/gta-vi-highlights`. The plugin itself is maintained upstream and is
installed into the separate Clips Kitty desktop app; it is not part of the
Remotion documentary renderer.

## Install

1. Install [Clips Kitty](https://github.com/ColinGPT9/clips-studio) version 2.1.0 or newer on Windows.
2. Open Clips Kitty and go to **Marketplace → Browse**.
3. Search **GTA 6** (or choose the **Gaming** filter).
4. Open **Grand Theft Auto 6 Clips Kitty Plugin** by `colingpt9`.
5. Choose **Details → Install**, confirm **Install** in the pipeline dialog, wait for **Ready**, then click **Done**.

If the Marketplace card is missing in your installed version, use
**Marketplace → Browse → For developers: install a pipeline you're writing →
From GitHub or another Git host** and enter:

- Repository: `https://github.com/ColinGPT9/Grand-Theft-Auto-6-Clips-Kitty-Plugin`
- Commit: `24380d61e48e540f08fffb659e0ddb3e2132cda2`

Then choose **Look at it before installing → Install**.

## Create GTA clips

1. Paste a link to a stream VOD into the Clips Kitty dashboard.
2. Enable **Gaming / Reaction**.
3. Choose a webcam layout if prompted.
4. Under **Gaming detector**, select **Grand Theft Auto 6 Clips Kitty Plugin**.
5. Click **Generate clips**.
6. Review each suggested clip, edit captions/framing, then export vertical video.

**Important host limitation:** the upstream README reports that Clips Kitty 2.1.0
ignores the plugin selection for videos added using **Upload video file**. Use a
VOD link until the host app update fixes this.

## What the plugin detects

It ranks likely chases, crashes, stunts, combat, NPC chaos, roleplay and spoken
funny moments using the host transcript plus sampled picture/audio changes.
It does not visually recognize cars, police or faces, so silent on-screen-only
events can be missed. The upstream project says GTA VI gameplay has not yet
been validated. Scores rank evidence; they do not predict views. Review every
clip before publishing.

Requirements: Clips Kitty 2.1.0+, Gaming / Reaction mode, and no dedicated GPU.
It uses the local AI model already configured in Clips Kitty when available;
otherwise it falls back to built-in rules. The plugin manifest declares no
network access or outbound data sending.

Use only footage you have permission to upload and publish. A popular channel's
use of a clip does not automatically make it copyright-free.

## Upstream source

- Repository: https://github.com/ColinGPT9/Grand-Theft-Auto-6-Clips-Kitty-Plugin
- Plugin ID: `colingpt9/gta-vi-highlights`
- Version checked: `0.5.3`
- Source commit checked: `24380d61e48e540f08fffb659e0ddb3e2132cda2`
- License: MIT
