<div align="center">

# 🦊 Aetherfox v2.0

**A fast, dual-engine, privacy-first Android browser powered by Rust.**

[![Version](https://img.shields.io/badge/Version-2.0%20Stable-7C4DFF?style=for-the-badge)](https://github.com/Adyan06BD/Aetherfox/releases)
[![Platform](https://img.shields.io/badge/Platform-Android-00BFA5?style=for-the-badge&logo=android&logoColor=white)](https://github.com/Adyan06BD/Aetherfox/releases)
[![License](https://img.shields.io/badge/License-Proprietary%20Freeware-2979FF?style=for-the-badge)](#license)
[![Made in Bangladesh](https://img.shields.io/badge/Made%20in-Bangladesh%20%F0%9F%87%A7%F0%9F%87%A9-006A4E?style=for-the-badge)](https://forgebd.lip-bd.workers.dev/)

[Download v2.0 APKs](https://github.com/Adyan06BD/Aetherfox/releases) • [Official Website](https://forgebd.lip-bd.workers.dev/)

</div>

---

## ✨ What's New in v2.0

Following the beta testing phase, **Aetherfox v2.0** arrives as a complete daily-driver release engineered for speed, media playback, and strict on-device privacy.

* **⚡ Dual-Engine Architecture (GeckoView + Chromium):** Automatically routes pages between **Mozilla GeckoView** (for extension-powered, tracker-free browsing) and **Chromium WebView** (for heavy web apps), with instant per-site switching.
* **🦀 Native Rust Core (`aether_core`):** Zero-allocation request filtering, tracker blocking, URL tracking-parameter stripping, and phishing/homograph checks compiled natively for Android with 16 KB page-size alignment.
* **🛡️ Out-of-the-Box Ad & Tracker Blocking:** Built-in **uBlock Origin** and **Rust Enhanced Tracking Protection** are active immediately on first launch across both normal and private tabs—no setup required.
* **🔒 100% Local Privacy (Zero Telemetry):** No accounts, no cloud sync, no analytics, and no remote crash-reporting SDKs. Includes **HTTPS-Only Mode**, **DNS-over-HTTPS** (Quad9 / Cloudflare), **Global Privacy Control (`Sec-GPC: 1`)**, **WebRTC IP Leak Protection**, and **Private-Tab Screenshot Protection**.
* **🎬 Enhanced Video & Media Experience:** Cross-site double-tap seeking (`-10s` / `+10s`), persistent playback speed locking (`1.0x`–`2.0x`), background audio playback, **Picture-in-Picture (PiP)**, and **Widevine DRM** support.
* **🧰 Complete Daily-Driver Toolkit:** Material You 3D Home screen, **Reader Mode**, **Find in Page**, **Save Page as PDF**, built-in **QR Code Scanner**, **Desktop Site** toggle, **WebAuthn / Passkeys**, **Android Autofill**, and offline `.json` backup/restore.

---

## 📥 Download & Installation

Grab the latest APK from the **[Releases Page](https://github.com/Adyan06BD/Aetherfox/releases)**:

| APK Variant | Recommended Device |
| :--- | :--- |
| **`app-arm64-v8a-release.apk`** | **Most modern Android phones** (2017 and newer — best size & performance) |
| **`app-armeabi-v7a-release.apk`** | Older 32-bit Android devices |
| **`app-x86_64-release.apk`** | Android emulators, Chromebooks, and x86_64 tablets |
| **`app-universal-release.apk`** | Works on all Android architectures |

> **Tip:** You can check for future releases anytime inside Aetherfox by opening **Settings** and tapping the **Updates** pill in the bottom-right corner.

---

## 📄 License

**Aetherfox** is **Proprietary Freeware** (`Copyright © 2026 Adyan Rahman Zayan. All rights reserved.`).

* **Free to Use:** Anyone may download, install, and use the official compiled APKs free of charge.
* **Closed Source:** Aetherfox's source code is proprietary and is not publicly distributed. Decompilation, reverse engineering, or redistribution of modified binaries is prohibited.
* **Third-Party Components:** Aetherfox incorporates unmodified third-party open-source components including **Mozilla GeckoView** (`MPL-2.0`), **Android System WebView / Chromium** (`BSD 3-Clause`), and **uBlock Origin** (`GPL-3.0`). Aetherfox is an independent project and is not affiliated with Mozilla Corporation or Google LLC.

---

<div align="center">

**Made in Bangladesh 🇧🇩**  
Lead Developer: **Adyan Rahman Zayan** • [ForgeBD](https://forgebd.lip-bd.workers.dev/)

</div>
