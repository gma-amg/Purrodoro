# Purrodoro

A pixel-art orange cat that lives on your screen as a Pomodoro timer. It sleeps while you focus, misses you if you wander off, and takes over your screen with yarn when it's time for a break.

## Download & Install

Grab the latest installer from the **[Releases page](https://github.com/gma-amg/Purrodoro/releases/latest)**:

| Platform | File | Notes |
| --- | --- | --- |
| **macOS (Apple Silicon — M1/M2/M3/M4)** | `Purrodoro-*-mac-arm64.dmg` | Drag Purrodoro into **Applications** |
| **macOS (Intel)** | `Purrodoro-*-mac-x64.dmg` | Drag Purrodoro into **Applications** |
| **Windows** | `Purrodoro-*-win-x64-setup.exe` | Double-click to install and launch |
| **Linux** | `Purrodoro-*-linux-*.AppImage` or `.deb` | `chmod +x *.AppImage` or `sudo apt install ./Purrodoro-*.deb` |

### First launch (unsigned app warning)

Because Purrodoro is an indie open-source app without paid code-signing certificates, your OS will show a warning the first time you open it:

- **macOS**: After dragging Purrodoro to **Applications**, right-click (or Control-click) the app and choose **Open**. On macOS Sequoia (15+), if it still blocks launch, open **System Settings → Privacy & Security**, scroll down, and click **Open Anyway**.
- **Windows**: In the SmartScreen popup, click **More info → Run anyway**.

## Using Purrodoro

- **Click** the cat to pet it.
- **Drag** the cat anywhere on your screen.
- **Right-click** the cat (or click its menu bar / system tray icon) to pause, take a break, re-open setup, toggle **Launch at login**, or quit.

## Run from source

Requires Node.js 18 or newer:

```bash
npm install
npm start
```

To build an installer for your current OS locally (output in `dist/`):

```bash
npm run dist
```

## Publishing a release

Releases for macOS, Windows, and Linux are built automatically by GitHub Actions:

- Push a version tag (`git tag v0.1.0 && git push origin v0.1.0`), **or**
- Go to **Actions → Build and Release → Run workflow** on GitHub.
