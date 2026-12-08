# TWP for Pale Moon 1.0.0rc1 — First Release Candidate

The first release candidate follows the 1.0.0b3 public beta. This build focuses on correcting source-language detection on multilingual pages and final stabilization. No new user-facing features have been added.

### [Fixed]
- Manual full-page translation with source **Auto** now delegates language detection to the selected translation provider instead of forcing the document's `<html lang>` value onto all page text.
- Selected-text translation with source **Auto** uses the same provider-side detection, so the selected text is not forced to match the page's declared language.

### [Preserved]
- Explicitly selected source languages continue to work as before.
- Automatic site/language translation rules remain based on page-language metadata and are not affected by the manual Auto change.
- Existing add-on ID, preferences, toolbar placement, cache and settings backup format remain unchanged.

### [Verified]
- The reported multilingual Pale Moon forum page (French and Czech content with `lang="en-US"` metadata) was tested in Pale Moon using Google Translate, Bing Translator and experimental DeepL. All three services translated it correctly.
- The final RC1 source passed **59/59 offline regression suites**. The clean-package check also confirmed two byte-identical XPI builds, archive integrity, all 63 runtime files, eight UI locales, the unchanged add-on ID and declared application targets.
- The final RC1 package was installed and checked in Pale Moon 35. The maintainer reported no regressions and confirmed that the existing features continue to work.

### [Compatibility]
- **Pale Moon 33–35** (primary target).
- **Basilisk 52.9.x** (basic compatibility; not full feature certification).
- New Moon, historical Firefox and other browser forks are **not supported**.

### [Notes]
- DeepL remains experimental and uses an unofficial endpoint.
- Google, Bing and DeepL endpoints are not guaranteed public APIs and may change or rate-limit requests.
- Translation text is sent to the selected provider; privacy-enhanced requests do not provide anonymity.
- This is an independent UXP port of [TWP – Translate Web Pages](https://github.com/FilipePS/Traduzir-paginas-web), licensed under **MPL 2.0**.
