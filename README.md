
<h1 align="center">Brut</h1>

<p align="center">
  Offline-First Visual Development Workspace
</p>

<p align="center">
  <img src="docs/screenshots/brut-showcase.png"
       alt="Brut Workspace Showcase"
       width="850">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Version-6.3.1-315BFF">
  <img src="https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E">
  <img src="https://img.shields.io/badge/Offline-First-39D98A">
  <img src="https://img.shields.io/badge/AI-Optional-C4B5FD">
  <img src="https://img.shields.io/badge/Price-Free-315BFF">
</p>

<p align="center">
  Designed & Developed by
  <a href="https://github.com/Psyell">Soheil Shahijani</a>
</p>

# Brut — Structured Source Edition

Brut Studio · Soheil Shahijani (Psyell) · v6.3.1 source distribution

Brut is a bilingual, offline-first visual coding workspace. This edition reorganizes the original Brut v6.3 HTML application into maintainable source files while preserving its existing runtime behavior, UI, local generation engine, converter, README generator, Acorn analysis, numeric WebAssembly, web preview and optional AI proxy integration.

## Run immediately (no installation)

- Open `dist/Brut-portable.html` for the self-contained edition.
- Or open `dist/index.html` with the rest of the `dist` directory intact, preferably via a static web server.
- For a static host, publish the contents of `dist/`. No server-side runtime is needed for the offline features. AI remains optional and requires a separately configured proxy.

## Develop locally

Requirements for building: Node.js 18+ and npm. No npm dependencies, CDN, API key, or package installation is required for the app or build.

```sh
npm run build
npm start
# Open http://127.0.0.1:8080
```

Alternatively, `npm run dev` builds and starts the local server. It is not a watch server; rebuild and refresh after edits. Set `PORT` to change the server port. The server binds to loopback only.

```sh
npm test
```

Build output is regenerated in `dist/`. Edit `src/`, not the distribution files.

## Project layout

```text
Brut-Scalable/
├── src/
│   ├── index.html              # Page shell with build-time includes
│   ├── views/                  # Header, navigation, six views, dialogs
│   ├── styles/                 # Workspace, refinements, branding
│   ├── assets/                 # Original Brut logo (WebP)
│   ├── vendor/                 # Local Acorn parser and embedded MIT notice
│   └── app/
│       ├── core/               # Shared state, storage, localization data
│       ├── data/               # Technology and template registries
│       ├── engine/             # Offline generator, validation, templates, AI
│       ├── converter/          # Numeric/data and SQL converters
│       ├── editor/             # Editor, file handling, local tools
│       ├── analysis/           # AST, WASM and project diagnostics
│       ├── preview/            # Sandboxed web preview
│       ├── projects/           # Project history and restore
│       ├── export/             # ZIP, downloads and README
│       ├── i18n/               # Language/theme application and translations
│       └── ui/                 # Form builder, navigation, event bindings
├── build.config.json           # Explicit source assembly order
├── scripts/                    # Dependency-free build and local server
├── tests/                      # Build checks and optional browser smoke test
├── docs/                       # Architecture and migration notes
├── dist/                       # Generated ready-to-use static and portable builds
├── package.json
└── README.md
```

## Architectural note

The existing application uses shared state and sequential function overrides. To avoid a risky rewrite, the 40 JavaScript source units are assembled into one classic JavaScript bundle in the exact original order. They are **not independent ES modules**. See `docs/architecture.md` for the migration plan. The third-party parser remains separate in the static build.

## Testing

`npm test` checks source assembly, JavaScript syntax, local assets and portable output. Optional browser regression test: install Python Playwright and a Chromium browser in your development environment, then run `python tests/browser_smoke.py` (set `CHROMIUM_PATH` if required). These test dependencies are not needed to use Brut.

See `docs/verification.md` for the actual results and limitations. The app preserves existing storage key names; browser data does not automatically transfer between different origins or local files. Export a backup from the old version and import it in the new version.

## Credits and usage

Designed and developed by Soheil Shahijani — [GitHub / Psyell](https://github.com/Psyell). © 2026 Brut Studio. The original bilingual usage and attribution terms are preserved in the About view. Third-party components remain subject to their own licenses; Acorn's MIT notice is retained in `src/vendor/acorn.js` and both builds. This distribution does not introduce a new software license.
