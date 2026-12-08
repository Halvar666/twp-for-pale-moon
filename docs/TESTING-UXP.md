# Testing the UXP port

Run `python3 tools/run-uxp-tests.py` for the complete maintained regression suite. The strict runner discovers every `test-*.js` and `test-*.py` under `tools/` and `uxp/tests/`, failing on nonzero exit codes or timeouts. Tests simulate browser/provider behavior; they do not replace a live Pale Moon session.

For release-candidate packaging, the suite includes a reproducibility check that builds the XPI twice and compares the bytes, validates the archive, checks the eight locale catalogs, application IDs, extension ID and manifest version.

## RC1 manual verification

- Mixed-language forum page with misleading `lang="en-US"` metadata: full-page Auto translation with Google, Bing and experimental DeepL. The maintainer confirmed all three services translate the reported page correctly.
- Selected-text Auto and explicit source-language selection.
- Automatic site/language rules remain metadata-driven.
- Restore original, dynamically inserted/modified text, cancellation and service backoff.
- JSON settings backup/restore, favorites, custom dictionary and keyboard shortcuts.
- Toolbar button in regular/compact toolbars and Customize Toolbar; About dialog reports the installed version.

## General manual test coverage

- Translate and restore via Google/Bing; selection dialog; cached vs uncached text.
- Toolbar button regular/small and Customize window, both default and complete themes.
- Keyboard shortcut remapping, collision detection and disabling.
- Auto translate per-site and per-language exceptions.
- Privacy settings and failure messages; privacy-enhanced requests do not provide anonymity.
- About dialog shows the actual installed add-on version, not a hardcoded value.

Upstream WebExtension files in `src/` must remain unchanged. In the XPI, the `uxp/tests/` and `uxp/artwork/` directories are omitted, as is upstream `src/`. Node/Python fixtures cannot substitute for real-browser smoke testing.
