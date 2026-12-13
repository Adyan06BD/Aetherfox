<div align="center">

# 🦊 Aetherfox Browser
**High-performance, privacy-first, cross-platform browser powered by Rust and Mozilla GeckoView.**

![Platform](https://img.shields.io/badge/Platform-Android%20%7C%20Linux%20%7C%20Windows-blue?style=for-the-badge)
![Core](https://img.shields.io/badge/Core-Rust%20(aether__core)-orange?style=for-the-badge&logo=rust)
![Engine](https://img.shields.io/badge/Engine-GeckoView-purple?style=for-the-badge&logo=firefox)
![Status](https://img.shields.io/badge/Android-Available%20Now-brightgreen?style=for-the-badge)
![Desktop](https://img.shields.io/badge/Desktop-In%20Development-yellow?style=for-the-badge)

*Built at the intersection of Mozilla GeckoView, Zen Browser UI design, and a memory-safe Rust core.*

</div>

---

## 🏛️ Architectural Overview

```mermaid
graph TD
    A[Aetherfox User Interface] -->|Android Compose / Zen UI| B(GeckoView Rendering Engine)
    A -->|Desktop CLI / Shell| C[Aetherfox Desktop]
    B --> D[Rust System Core: aether_core]
    C --> D
    D -->|HTTPS Enforcement| E[Secure Web]
    D -->|Tracker / Ad Blocking| F[Privacy Shield]
    D -->|URL Sanitization| G[Tracking Parameter Stripping]
