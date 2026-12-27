<div align="center">

<img src="assets/icon.png" alt="rdive logo" width="110" />

# rdive

**A fast, free, open-source Windows AI desktop copilot inspired by OpenAI Skydive.**  
Works with your existing **ChatGPT**, **Gemini**, **OpenRouter**, or local **Ollama** — no Pro subscription required.

[![Platform](https://img.shields.io/badge/Platform-Windows%2010%2F11-18e62f?style=flat-square&logo=windows)](https://github.com/ssampleritgithubb/rdive/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-black?style=flat-square)](LICENSE)
[![Release](https://img.shields.io/github/v/release/ssampleritgithubb/rdive?style=flat-square&color=18e62f)](https://github.com/ssampleritgithubb/rdive/releases/latest)
[![Stars](https://img.shields.io/github/stars/ssampleritgithubb/rdive?style=flat-square&color=18e62f)](https://github.com/ssampleritgithubb/rdive/stargazers)

### [⬇️ Download rdive v1.0.0 (Windows Portable)](https://github.com/ssampleritgithubb/rdive/releases/tag/v1.0.0)

<br />

<img src="assets/demo.gif" alt="rdive animated demo" width="820" />

</div>

---

## Dashboard

<p align="center">
  <img src="assets/dashboard.png" alt="rdive dashboard screenshot" width="820" />
</p>

## Why rdive?

`rdive` is a tuned, rebranded fork of [Jiwa](https://github.com/AryaBandhu/jiwa) (originally based on **Opensky**), focused on fixing real-world Windows reliability issues so tasks actually finish fast without constant stops:

| Feature | What it does |
|---|---|
| **Sleek neon-green HUD** | Dark glass floating bar, animated working shimmer, custom **RR** logo, neon-green cursor, and dual-ring expanding click ripple |
| **No unwanted pauses** | Removes false mouse-move pauses, pixel-drift takeover checks, `focusedControl` typing aborts, and live-page click lockouts (e.g. YouTube hover previews) |
| **Real Win32 `drag` support** | Sends absolute virtual-desktop `MOUSEEVENTF_MOVE` events so MS Paint, sliders, and canvas apps draw smoothly |
| **Instant clipboard paste** | Uses direct `Ctrl+V` (`VK_CONTROL` + `VK_V`) for long text (>15 chars, up to 50,000 chars) while preserving your clipboard — avoids Windows 11 Notepad's `VK_PACKET` character-repeat bug |
| **Live Voice Typing (`Win + H`)** | When direct ChatGPT audio isn't available, clicking the mic button focuses the bar and triggers Windows 11 live Voice Typing as you speak |
| **Instant local shortcuts (<100 ms)** | `volume up/down`, `mute/unmute`, `play/pause`, `next/previous track`, `lock pc`, and `take a screenshot` (saves to Desktop) |
| **Emergency Stop (`Esc`)** | Press `Esc` during any task to stop immediately and jump straight back to the typing box |
| **In-bar Microphone Picker** | Switch audio inputs quickly from **Settings → Voice → Microphone** |
| **Sharp adaptive screenshots** | `1600px` JPEG (`0.82`), `10 FPS` local capture, and action-aware settle delays |
| **No surprise overwrites** | Auto-updates disabled so upstream releases won't overwrite your local build |

---

## Quick Start (Windows Portable)

1. Download **`RR-Desktop-win-x64.zip`** from [**Releases → v1.0.0**](https://github.com/ssampleritgithubb/rdive/releases/tag/v1.0.0).
2. Extract the folder anywhere and run **`RR.exe`**.
3. Open **Settings** and connect your own AI provider (ChatGPT, Gemini, OpenRouter, or local Ollama).

> **Windows SmartScreen note:** Because `RR.exe` is unsigned, Windows may show *"Windows protected your PC"* on first launch. Click **More info → Run anyway** — or inspect/run directly from source below.

## Run From Source

```bash
git clone https://github.com/ssampleritgithubb/rdive.git
cd rdive
npm install
npm start
```

## License & Credits

Released under the **MIT License** — see [LICENSE](LICENSE).

Based on the open-source work of:
- **Jiwa** — Copyright (c) 2026 Aryabandhu and Yashu Developer
- **Opensky** — Copyright (c) 2026 Saad Kamal and Opensky contributors

If you find **rdive** useful, consider giving it a ⭐ on GitHub!
