# Purrodoro

<p>
  <img src="build/icon.png" alt="Purrodoro icon" width="72" align="left" hspace="14" />
  <strong>A pixel-art orange cat that lives on your screen as a Pomodoro timer.</strong><br/>
  Purrodoro naps quietly in the corner while you focus, notices if you wander away from your computer, and unleashes yarn across your screen when it's time to take a break.
</p>

<br clear="left"/>

![Purrodoro on your desktop: focus mode and break yarn takeover](docs/in-action.png)

## What it does

- **Stays out of your way while you work** — floats transparently above your windows with a compact timer pill and lets clicks pass through empty space around the cat.
- **Reacts to you** — click the cat to pet it (it purrs with hearts), drag it to any corner of your screen, or leave your desk and watch it look around, meow, and dramatically cry because it misses you.
- **Three timer modes** — classic **Pomodoro** (25m focus / 5m short break / 15m long break every 4th session), **Custom** intervals, or **Screen-time only** (just reminds you to rest after continuous screen time, default 2 hours).
- **Three break styles**:
  - **Gentle** — cat and speech bubble only.
  - **Playful** — the cat patrols your screen and fills it with red yarn, with a **Snooze 5 min** option.
  - **Persistent** — full yarn takeover with no snooze button.

![Purrodoro cat moods](docs/cat-moods.png)

## First-launch setup

The first time you open Purrodoro, a quick three-step wizard lets you name your cat (default: **Marmalade**), pick your focus rhythm, and choose how insistent your break reminders should be. You can reopen setup anytime from the right-click or tray menu.

![Three-step first-launch setup](docs/setup-wizard.png)

## How to install

Download the installer for your OS from the **[Latest Release](https://github.com/gma-amg/Purrodoro/releases/latest)** — no Node.js or terminal required.

### macOS

1. Download the `.dmg` for your Mac:
   - **Apple Silicon (M1 / M2 / M3 / M4):** `Purrodoro-*-mac-arm64.dmg`
   - **Intel Mac:** `Purrodoro-*-mac-x64.dmg`
2. Open the `.dmg` and drag **Purrodoro** into your **Applications** folder.
3. **First launch (unsigned app):** Because Purrodoro does not use a paid Apple Developer certificate, macOS will block the first open:
   - Right-click (or Control-click) **Purrodoro** in **Applications** and choose **Open**.
   - On **macOS Sequoia (15+)**, if macOS still blocks launch, open **System Settings → Privacy & Security**, scroll down to the Purrodoro notice, and click **Open Anyway**.

### Windows

1. Download `Purrodoro-*-win-x64-setup.exe`.
2. Double-click the installer to install and launch Purrodoro (it also adds Start Menu and Desktop shortcuts).
3. **First launch (unsigned app):** If Windows SmartScreen appears, click **More info → Run anyway**.

### Linux

Choose either package from the Releases page:

- **Debian / Ubuntu (`.deb`):**
  ```bash
  sudo apt install ./Purrodoro-*-linux-amd64.deb
  ```
- **Universal AppImage (`.AppImage`):**
  ```bash
  chmod +x Purrodoro-*-linux-x86_64.AppImage
  ./Purrodoro-*-linux-x86_64.AppImage
  ```

> **Linux note:** Purrodoro uses a transparent overlay window, which requires a composited desktop (enabled by default on Ubuntu GNOME and standard KDE Plasma). On uncomposited X11 desktops, the overlay background appears black.

## Controls

| Action | How |
| --- | --- |
| **Pet the cat** | Click the cat |
| **Move the cat** | Click and drag the cat anywhere on screen |
| **Open menu** | Right-click the cat, or click the Purrodoro icon in your menu bar / system tray |
| **Menu actions** | Start / Pause / Resume, Take a break now, Reset, Set up session…, Launch at login (macOS & Windows), Quit |

## Run from source

Requires Node.js 18 or newer:

```bash
npm install
npm start
```

To build an installer locally for your current OS (output in `dist/`):

```bash
npm run dist
```

## Publishing a new release

Installers for macOS (`arm64` + `x64`), Windows (`x64`), and Linux (`.AppImage` + `.deb`) are built and attached to a GitHub Release automatically via GitHub Actions:

- Push a version tag (`git tag v0.1.0 && git push origin v0.1.0`), **or**
- Go to **Actions → Build and Release → Run workflow** on GitHub.
