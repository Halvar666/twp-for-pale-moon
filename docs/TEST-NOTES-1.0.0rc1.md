# TWP for Pale Moon 1.0.0rc1 — Test notes

## Scope

RC1 is a stabilization and correction release candidate based on the 1.0.0b3 feature set. No new user-facing features are introduced.

The main correction changes manual source-language Auto handling:
- Full-page manual translation passes `auto` to the selected provider instead of forcing the page's document-level `lang` attribute onto all content.
- Selected-text translation also passes Auto to the provider.
- Explicit source-language choices remain unchanged.
- Automatic site translation rules continue to use document-language metadata.

## Final RC1 verification

- **59/59 offline regression suites passed** on the final RC1 source (0 failures, 0 timeouts), including dynamic content, page translation, selected text, automatic metadata policy, restore, packaging, locale coverage and application identity.
- The RC1 clean-package test built the XPI twice and confirmed byte-identical output, archive integrity, 63 runtime files, all eight UI locales, the expected version, unchanged add-on ID and both declared application targets.
- Final XPI: `TWP-for-Pale-Moon-UXP-1.0.0rc1.xpi`
- Final XPI SHA256: `7f89bcc8eae459625faee8e3266a3c0b8fa9fb027a92daecce71b4b20ec4d29c`
- In Pale Moon, the reported multilingual French/Czech forum page with `lang="en-US"` was tested using Google Translate, Bing Translator and experimental DeepL. All three services translated it correctly.
- The maintainer installed the final RC1 package in Pale Moon 35 and reported no regressions; existing features continue to work.
- The original upstream WebExtension source snapshot in `src/` remains unmodified.
- Add-on ID and declared Pale Moon/Basilisk application targets are unchanged.

The browser smoke test is maintainer-reported and confirms the tested Pale Moon 35 environment. It does not establish exhaustive certification of every provider feature or every supported browser version.
