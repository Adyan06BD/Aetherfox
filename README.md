<div align="center">

<img src="./aetherfox-icon.png" width="88" alt="Aetherfox icon" />

<br />

<img src="./assets/aetherfox-hero.svg" width="100%" alt="Aetherfox — Dual-Engine Privacy Browser" />

<br />

<p>
  <a href="https://github.com/Adyan06BD/Aetherfox/releases/latest">
    <img src="https://img.shields.io/github/v/release/Adyan06BD/Aetherfox?style=for-the-badge&label=Latest&color=6750A4" alt="Latest Release" />
  </a>
  <a href="https://github.com/Adyan06BD/Aetherfox/releases">
    <img src="https://img.shields.io/github/downloads/Adyan06BD/Aetherfox/total?style=for-the-badge&color=0EA5E9" alt="Total Downloads" />
  </a>
  <img src="https://img.shields.io/badge/Android-8.0%2B-3DDC84?style=for-the-badge&logo=android&logoColor=white" alt="Android 8.0+" />
  <a href="https://github.com/Adyan06BD/Aetherfox/commits/main">
    <img src="https://img.shields.io/github/last-commit/Adyan06BD/Aetherfox?style=for-the-badge&color=4F378B" alt="Last Commit" />
  </a>
  <img src="https://img.shields.io/github/stars/Adyan06BD/Aetherfox?style=for-the-badge&color=F59E0B" alt="Stars" />
</p>

<a href="https://github.com/Adyan06BD/Aetherfox/releases/tag/v2.1.5"><img src="https://img.shields.io/badge/Download-v2.1.5%20APK-7C3AED?style=flat-square&logo=android&logoColor=white" alt="Download v2.1.5" /></a>
&nbsp;
<a href="https://forgebd.lip-bd.workers.dev"><img src="https://img.shields.io/badge/Website-forgebd.lip--bd.workers.dev-06B6D4?style=flat-square" alt="Official Website" /></a>
&nbsp;
<a href="https://github.com/Adyan06BD/Aetherfox/issues/new/choose"><img src="https://img.shields.io/badge/Report-Issue-EF4444?style=flat-square&logo=github&logoColor=white" alt="Report Issue" /></a>

</div>

---

> [!IMPORTANT]
> **Feature Freeze Notice:** **Aetherfox `v2.1.5`** is the final stabilization release of the `v2.x` line. New features are paused while development resets cleanly for **Aetherfox `v3.0`**—a modular ground-up rebuild keeping the same Material You 3 / Zen UI design.

---

## Live Architecture

<img src="./assets/engine-flow.svg" width="100%" alt="Aetherfox Live Dual-Engine Request Pipeline" />

<details>
<summary><b>🔬 Compare Engines &amp; Core Layers</b></summary>

<br />

| Layer | Role | Extensions | Key Strengths |
| :--- | :--- | :---: | :--- |
| **`aether_core` (Rust)** | Native pre-routing shield | Built-in | Zero-allocation filtering, `16 KB` page alignment, param stripping, Focus Mode, phishing/homograph checks |
| **Mozilla GeckoView** | Primary rendering engine | Supported | Built-in **uBlock Origin**, `moz-extension://` add-ons, Enhanced Tracking Protection |
| **Chromium WebView** | `AUTO` switch &amp; per-site engine | Not supported | Broad site compatibility, quick engine switching, isolated per-tab fallback |

</details>

---

## What's Inside `v2.1.5`

| | |
| :--- | :--- |
| **⚡ Dual-Engine Switching**<br>Run sites on **GeckoView** or **Chromium WebView** via `AUTO`, `GECKO`, and `CHROMIUM` modes with per-site switching. | **🦀 Native Rust Core**<br>On-device request filtering, URL tracking-parameter stripping, Focus Mode blocking, and phishing/homograph checks. |
| **🛡️ Built-In Shield &amp; Privacy**<br>Bundled **uBlock Origin**, HTTPS-Only Mode, DNS-over-HTTPS, Sec-GPC, WebRTC IP Guard, biometric private-tab lock, and `FLAG_SECURE` screenshot blocking. | **🎮 Game Mode &amp; Media**<br>Per-site Game Mode in the Site Shield sheet, autoplay support, Gecko pull-to-refresh disable, `-10s / +10s` double-tap seek, and cleaner wake-lock cleanup. |

---

## Download `v2.1.5`

| Architecture | File | Size | Best For |
| :--- | :--- | :---: | :--- |
| **ARM64** *(Recommended)* | `app-arm64-v8a-release.apk` | `214 MB` | Modern Android phones (2018+) |
| **ARMv7** | `app-armeabi-v7a-release.apk` | `171 MB` | Older 32-bit Android devices |
| **x86_64** | `app-x86_64-release.apk` | `234 MB` | 64-bit emulators, PCs &amp; Chromebooks |
| **x86** | `app-x86-release.apk` | `42 MB` | Legacy 32-bit x86 *(see note below)* |

<details>
<summary><b>🔐 Verify SHA-256 Checksums</b></summary>

<br />

| File | SHA-256 |
| :--- | :--- |
| `app-arm64-v8a-release.apk` | `1439666b6f6f9fef99e52bed605dcd58012f4fd04fb456d2960d836b5ed47b1f` |
| `app-armeabi-v7a-release.apk` | `7c070d7150253e201df79c7ce597dafc3ac0da16ed10d1730cdd6a8e945641ac` |
| `app-x86_64-release.apk` | `5d47cad15c2ce6e700599701ed6eac8a61270fa409d1150239291e4b0c890d40` |
| `app-x86-release.apk` | `fdb32968bbac65e1460dfc0cf432b73b84fab01554f1745adcf0bd51a73b2835` |

```bash
# Linux / macOS
sha256sum app-arm64-v8a-release.apk

# Windows (PowerShell)
Get-FileHash .\app-arm64-v8a-release.apk -Algorithm SHA256
