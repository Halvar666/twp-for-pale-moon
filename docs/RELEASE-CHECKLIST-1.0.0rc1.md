# Release checklist — TWP for Pale Moon 1.0.0rc1

## Source and build

- [x] Merge the RC1 source branch into `main`; confirmed the original upstream `src/` snapshot is unchanged.
- [x] Confirm `uxp/install.rdf` and the packaged `README.txt` report `1.0.0rc1` (clean-package test).
- [ ] Confirm the About dialog and Add-ons Manager display `1.0.0rc1`.
- [x] Run `python3 tools/run-uxp-tests.py`; **59/59 suites passed**, zero failures/timeouts.
- [x] Run the clean-package test; two XPI builds were byte-identical. SHA256: `7f89bcc8eae459625faee8e3266a3c0b8fa9fb027a92daecce71b4b20ec4d29c`.
- [x] Confirm archive integrity, 63 runtime files, eight UI locales, both application targets and the unchanged add-on ID.

## Pale Moon verification

- [x] On the reported multilingual French/Czech forum page with `lang="en-US"`, manual full-page Auto translation was confirmed with Google, Bing and experimental DeepL.
- [x] Install the final RC1 XPI in Pale Moon 35; the maintainer reports no regressions.
- [x] Verify selected-text Auto, explicit source language, automatic site rules and Restore original; no regressions reported.
- [x] Verify settings backup/restore, favorites, custom dictionary, shortcuts, dynamic content and service backoff; no regressions reported.
- [ ] Confirm the About dialog and Add-ons Manager show 1.0.0rc1.

## GitHub release

- [x] Merge the final RC1 source and documentation to `main`.
- [ ] Create tag `1.0.0rc1` on the final source commit.
- [ ] Publish GitHub Release `TWP for Pale Moon 1.0.0rc1` as **Pre-release**.
- [ ] Attach `TWP-for-Pale-Moon-UXP-1.0.0rc1.xpi` and paste `docs/RELEASE-NOTES-1.0.0rc1.md`.
- [ ] Preserve previous beta tags and assets; do not claim New Moon or Firefox support.
