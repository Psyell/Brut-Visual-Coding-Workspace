# Verification — structured source edition

Performed against the reorganized source and rebuilt portable HTML:

- Node.js 22: build successful; all 3 build tests passed, including syntax and byte-for-byte source assembly.
- Chromium via Playwright: portable HTML loaded using `set_content`; English default, original logo loaded.
- Offline mode: all 320 registered compatible combinations generated a valid file map with README (not full execution of every generated project).
- JavaScript-to-Python numeric function conversion, HTML/JS preview with confirmation accepted, bilingual About view, theme switching and 390/320 px viewport overflow checks passed.
- No JavaScript page errors recorded during those checks.

Limitations: direct localhost navigation was blocked by the test environment, so direct URL deployment, `file://` navigation and persistent storage across reloads were not verified in this run. Real AI proxy calls, Firefox/Safari and independent execution/compilation of all generated projects were not verified. The static distribution references local files and was checked for asset existence and source equivalence, but not loaded directly in a browser during these tests.
