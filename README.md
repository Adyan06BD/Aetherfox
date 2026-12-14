<div align="center">

<img src="https://raw.githubusercontent.com/Adyan06BD/ForgeBD.github.io/main/aetherfox-icon.png" width="112" alt="Aetherfox icon" />

# Aetherfox Browser

**A privacy-focused Android browser built on Mozilla’s GeckoView, with a Rust core.**

![Release](https://img.shields.io/github/v/release/Adyan06BD/Aetherfox?include_prereleases&style=flat-square&label=release)
![Status](https://img.shields.io/badge/status-public%20beta-fbbf24?style=flat-square)
![Platform](https://img.shields.io/badge/platform-Android-3ddc84?style=flat-square&logo=android&logoColor=white)
![Engine](https://img.shields.io/badge/engine-GeckoView-7c3aed?style=flat-square)
![Core](https://img.shields.io/badge/core-Rust-dea584?style=flat-square&logo=rust&logoColor=black)
![Price](https://img.shields.io/badge/price-free-10b981?style=flat-square)
![Desktop](https://img.shields.io/badge/desktop-in%20development-64748b?style=flat-square)

[![Download APK](https://img.shields.io/badge/Download-APK%20%28beta%29-2ea44f?style=for-the-badge&logo=android&logoColor=white)](https://github.com/Adyan06BD/Aetherfox/releases/latest)

[Install](#install) | [Features](#features) | [How it works](#how-it-works) | [Roadmap](#roadmap) | [FAQ](#faq) | [Report a bug](https://github.com/Adyan06BD/Aetherfox/issues)

</div>

> [!NOTE]
> Aetherfox is in public beta. Some features are missing and there may be small bugs. If you find one, please [open an issue](https://github.com/Adyan06BD/Aetherfox/issues).

---

## Install

1. Download the APK from the [Releases page](https://github.com/Adyan06BD/Aetherfox/releases/latest). The current build is one APK for all phone types, about 280 MB. Smaller downloads for specific phone types are planned.
2. Open the file on your phone. If Android asks, allow installs from your browser or file manager.
3. To check your download, compare its SHA-256 with the one shown next to the file on the Releases page.

## Features

| Feature | What you get |
| :-- | :-- |
| Three toolbar layouts | Bottom, top, or split (address bar on top, buttons at the bottom) |
| Floating bars | Material You pill-shaped bars with no background strip |
| Website dark mode | Pages follow the browser’s light or dark theme |
| Customization | Wallpaper presets or your own image, page text size, and UI size |
| Reader view | A clean, distraction-free view for articles |
| Long-press menu | Copy, share, and download options for links and images |
| Site permissions | Camera, microphone, and location prompts per site |
| Extensions | Install add-ons from Mozilla Add-ons |
| Downloads manager | See and manage your downloads |
| Privacy tools | HTTPS upgrade, tracker and ad blocking, and removal of tracking parameters from links |

## How it works

```mermaid
flowchart TD
    UI["Android interface<br/>Jetpack Compose"] --> GV["GeckoView<br/>Mozilla's rendering engine"]
    GV --> CORE["aether_core<br/>Rust library"]
    DESK["Desktop shell<br/>in development"] -.-> CORE
    CORE --> HTTPS["HTTPS upgrade"]
    CORE --> BLOCK["Tracker and ad blocking"]
    CORE --> CLEAN["Tracking parameter removal"]

    classDef ui fill:#1e3a8a,stroke:#93c5fd,color:#ffffff
    classDef engine fill:#4c1d95,stroke:#c4b5fd,color:#ffffff
    classDef core fill:#7c2d12,stroke:#fdba74,color:#ffffff
    classDef later fill:#1f2937,stroke:#9ca3af,color:#ffffff,stroke-dasharray: 5 5
    class UI ui
    class GV engine
    class CORE,HTTPS,BLOCK,CLEAN core
    class DESK later
```

The interface is written in Jetpack Compose. Web pages are drawn by GeckoView, Mozilla’s browser engine. A Rust library called `aether_core` handles HTTPS upgrades, tracker and ad blocking rules, and the removal of tracking parameters from links.

## Roadmap

- [x] Android public beta
- [ ] Page translation
- [ ] Smaller downloads for specific phone types
- [ ] Google Play release
- [ ] Desktop version for Linux and Windows

## FAQ

<details>
<summary>Is Aetherfox open source?</summary>

No. It is free to use, but the source code is not published.

</details>

<details>
<summary>Is this Firefox?</summary>

No. Aetherfox uses GeckoView, the same engine that Firefox for Android is built on, so pages render in a similar way. It is an independent app and is not made by Mozilla.

</details>

<details>
<summary>Why is the download so large?</summary>

GeckoView is a full browser engine, and the current APK contains builds for several phone types. Smaller per-phone downloads are planned.

</details>

## Credits and license

Aetherfox is free to use. Copyright 2026 ForgeBD. All rights reserved.

Aetherfox uses Mozilla’s GeckoView engine under the [Mozilla Public License 2.0](https://www.mozilla.org/MPL/2.0/). The visual design is inspired by Zen Browser. Aetherfox is not affiliated with or endorsed by Mozilla or Zen Browser. Firefox and Mozilla are trademarks of the Mozilla Foundation.

More apps by ForgeBD: [forgebd.lip-bd.workers.dev](https://forgebd.lip-bd.workers.dev/)
