# TWP for Pale Moon 1.0.0rc1 — Test notes

## Scope

RC1 is a stabilization and correction release candidate based on the 1.0.0b3 feature set. No new user-facing features are introduced.

The main correction changes manual source-language Auto handling:
- Full-page manual translation passes `auto` to the selected provider instead of forcing the page's document-level `lang` attribute onto all content.
- Selected-text translation also passes Auto to the provider.
- Explicit source-language choices remain unchanged.
- Automatic site translation rules continue to use document-language metadata.

## Verification already completed on the pre-RC1 source

- **59/59 offline regression suites passed**, including dynamic content, page translation, selected text, automatic metadata policy, restore, packaging, locale coverage and application identity.
- In Pale Moon, the reported multilingual French/Czech forum page with `lang="en-US"` was tested using Google Translate, Bing Translator and experimental DeepL. All three services translated it correctly.
- The original upstream WebExtension source snapshot in `src/` remains unmodified.
- Add-on ID and declared Pale Moon/Basilisk application targets are unchanged.

## Final RC1 release gate

After merging this release-candidate cleanup:
1. Run `python3 tools/run-uxp-tests.py` and record the full result.
2. Build the XPI twice and confirm byte-for-byte reproducibility.
3. Inspect the XPI for version `1.0.0rc1`, extension ID, application targets, eight locale catalogs and the expected 63 runtime entries.
4. Install the final RC1 package over the previous beta in Pale Moon 35 and verify saved settings and toolbar placement.

The live test above confirms the reported multilingual-page regression only; it is not a claim that every provider feature or every supported browser version has been exhaustively tested.
