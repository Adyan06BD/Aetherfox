<div align="center">
  <img src="https://raw.githubusercontent.com/Adyan06BD/ForgeBD.github.io/main/aetherfox-icon.png" alt="Aetherfox Browser Logo" width="112" height="112" />

  <h1>Aetherfox Browser</h1>

  <p>
    <strong>Privacy-First • Rust-Powered • Material You Design 3</strong><br />
    A lightweight, high-speed browser built for Android phones, tablets, desktops, and TVs.
  </p>

  <p>
    <a href="https://github.com/Adyan06BD/Aetherfox/releases/latest">
      <img src="https://img.shields.io/badge/Release-v2.0%20Stable-10B981?style=for-the-badge&logo=android&logoColor=white" alt="Release v2.0 Stable" />
    </a>
    <img src="https://img.shields.io/badge/Engine-GeckoView%20162.0-FF7139?style=for-the-badge&logo=firefox-browser&logoColor=white" alt="GeckoView 162.0" />
    <img src="https://img.shields.io/badge/Core-Rust%2016%20KB%20Aligned-DEA584?style=for-the-badge&logo=rust&logoColor=black" alt="Rust 16 KB Aligned" />
    <a href="https://forgebd.lip-bd.workers.dev/">
      <img src="https://img.shields.io/badge/Hub-ForgeBD%20Portal-006A4E?style=for-the-badge" alt="ForgeBD Portal" />
    </a>
  </p>

  <p>
    <a href="https://github.com/Adyan06BD/Aetherfox/releases/latest"><strong>Download v2.0 APKs</strong></a>
    &nbsp;•&nbsp;
    <a href="https://forgebd.lip-bd.workers.dev/"><strong>Official ForgeBD Store</strong></a>
    &nbsp;•&nbsp;
    <a href="https://github.com/Adyan06BD/Aetherfox/issues"><strong>Report an Issue</strong></a>
  </p>
</div>

---

### Core Architecture & Features

* **Rust Privacy & Security Engine (`libaether_core.so`):** Zero-allocation ad and tracker blocking (`Strict` Enhanced Tracking Protection), automatic tracking query stripping (`utm_*`, `fbclid`, `gclid`, `si`), phishing/homograph domain protection, offline QR code link sharing, and an encrypted local Password & Autofill vault.
* **Unified Top & Bottom Omnibox:** Switch effortlessly between Top and Bottom toolbar placement. In Bottom mode, the address bar docks cleanly above any soft keyboard—including Gboard, Redmi/Xiaomi Keyboard, SwiftKey, and FlorisBoard.
* **Shadow DOM Long-Press Menu:** Traverses nested SPA and Shadow DOM elements (including mobile YouTube video cards) to open a theme-matched floating menu with **Open in new tab**, **Open in background tab**, **Open in private tab**, **Open image in new tab**, **Copy link**, **Share**, and **Download / Save**.
* **Material You Expressive Control Tray:** Compact pull-up Quick-Settings sheet featuring live toggles for installed extensions, **Page Zoom (`50%–200%`)**, **Reader Mode**, **Find in Page**, **Save as PDF**, **Print**, and **Tab Collections**.
* **Low-RAM & Multi-Device Optimization:** Automatic background tab suspension (`setActive(false)`), Android App Zygote process support, and `DeviceTierManager` scaling from 512 MB RAM phones to Samsung DeX, ChromeOS, FydeOS, PrimeOS, and Android TV.

---

### Download Guide (`v2.0`)

Download the APK built for your device's processor architecture from **[GitHub Releases](https://github.com/Adyan06BD/Aetherfox/releases/latest)**:

| APK Asset | Target Devices |
| :--- | :--- |
| `app-arm64-v8a-release.apk` | **Recommended** — Modern Android phones & tablets (2018–2026), Samsung DeX |
| `app-armeabi-v7a-release.apk` | Older 32-bit ARM phones & legacy Android TV boxes |
| `app-x86_64-release.apk` | Chromebooks (ChromeOS), FydeOS, PrimeOS, Phoenix OS & PC emulators |
| `app-universal-release.apk` | All-in-one build compatible with every supported CPU architecture |

#### Quick Installation
1. Download the matching `.apk` file from the **Assets** section on the latest release page.
2. When prompted by Android, enable **"Install unknown apps"** for your browser or file manager.
3. *(Optional)* Open **Settings → Set Aetherfox as Default Browser** to open external links directly in Aetherfox.

---

### Credits & Licensing

<div align="center">
  <p>
    🇧🇩 <strong>Built in Dhaka, Bangladesh by <a href="https://forgebd.lip-bd.workers.dev/">ForgeBD</a></strong><br />
    Lead Dev: <strong>Adyan Rahman</strong> (<a href="https://github.com/Adyan06BD">@Adyan06BD</a>)
  </p>
</div>

* **Proprietary Freeware:** Copyright © 2026 **Adyan06BD**. All rights reserved.
* **Mozilla GeckoView:** Incorporates Mozilla's open-source GeckoView engine licensed under the [Mozilla Public License 2.0 (MPL-2.0)](https://www.mozilla.org/en-US/MPL/2.0/). Aetherfox Browser is an independent project and is not affiliated with or endorsed by Mozilla Corporation.
