# RR Desktop

A customized, rebranded fork of [Jiwa](https://github.com/AryaBandhu/jiwa) (originally based on Opensky) — a fast, hands-free AI desktop copilot for Windows.

## What's Changed in This Fork
- **Rebranded to RR:** Custom neon-green **RR** logo, dark circular app cover icon (`assets/rr.ico`), dark glass floating bar with neon-green accents, animated working shimmer, and dual-ring green click ripple overlay.
- **No unwanted pauses:** Removed mouse-movement pauses, pixel-drift takeover checks, `focusedControl` typing aborts, and false `guard.js` click lockouts on live/animated pages like YouTube.
- **Full Win32 `drag` support:** Added real `MOUSEEVENTF_MOVE | ABSOLUTE | VIRTUALDESK` drag support for MS Paint, sliders, and canvas apps.
- **Instant clipboard paste & 50k limit:** Uses direct `Ctrl+V` (`VK_CONTROL` + `VK_V`) for long text (>15 chars) while preserving the clipboard — avoiding Windows 11 Notepad's `VK_PACKET` character-repeat bug.
- **Live Voice Typing (`Win + H`):** When direct ChatGPT audio isn't available, the green mic button focuses the **Ask RR…** input box and triggers Windows 11 live Voice Typing.
- **Instant local shortcuts (<100 ms):** `volume up/down`, `mute/unmute`, `play/pause`, `next/previous track`, `lock pc`, and `take a screenshot` (saves to Desktop).
- **Emergency stop (`Esc`):** Pressing `Esc` during a task stops it immediately and returns focus to the typing box.
- **In-bar Microphone Picker:** Added **Settings → Voice → Microphone** for quick audio input switching.
- **Auto-updates disabled:** Removed update checks and UI so upstream releases don't overwrite local modifications.
- **Sharp adaptive screenshots:** `1600px` JPEG (`0.82`), `10 FPS` capture, and action-aware settle delays.

## Setup
```bash
npm install
npm start
```

## License & Credits
MIT License — see [LICENSE](LICENSE).

Based on:
- **Jiwa** — Copyright (c) 2026 Aryabandhu and Yashu Developer
- **Opensky** — Copyright (c) 2026 Saad Kamal and Opensky contributors