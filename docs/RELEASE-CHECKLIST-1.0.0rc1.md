# Release checklist — TWP for Pale Moon 1.0.0rc1

## Source and build

- [x] Merge the RC1 source branch into `main`; confirmed the original upstream `src/` snapshot is unchanged.
- [ ] Confirm `uxp/install.rdf`, the packaged `README.txt` and the About dialog report `1.0.0rc1`.
- [ ] Run `python3 tools/run-uxp-tests.py`; require all suites to pass with zero failures/timeouts.
- [ ] Run `python3 tools/build-uxp.py` twice; confirm byte-identical XPI files and record SHA256.
- [ ] Confirm archive integrity, 63 expected runtime files, eight UI locales, both application targets and the unchanged add-on ID.

## Pale Moon verification

- [x] On the reported multilingual French/Czech forum page with `lang="en-US"`, manual full-page Auto translation was confirmed with Google, Bing and experimental DeepL.
- [ ] Install the final RC1 XPI over 1.0.0b3 in Pale Moon 35 without resetting preferences or toolbar placement.
- [ ] Verify selected-text Auto, explicit source language, automatic site rules and Restore original.
- [ ] Verify settings backup/restore, favorites, custom dictionary, shortcuts, dynamic content and service backoff.
- [ ] Confirm the About dialog and Add-ons Manager show 1.0.0rc1.

## GitHub release

- [x] Merge the final RC1 source and documentation to `main`.
- [ ] Create tag `1.0.0rc1` on the final source commit.
- [ ] Publish GitHub Release `TWP for Pale Moon 1.0.0rc1` as **Pre-release**.
- [ ] Attach `TWP-for-Pale-Moon-UXP-1.0.0rc1.xpi` and paste `docs/RELEASE-NOTES-1.0.0rc1.md`.
- [ ] Preserve previous beta tags and assets; do not claim New Moon or Firefox support.
