# Architecture and development guide

## Current boundaries

The source folders reflect responsibilities, not yet isolated module scopes. `build.config.json` is the canonical dependency/initialization order. The build concatenates original source fragments unchanged; no transformation or minification is performed. Function declarations and legacy override chains rely on this order and on a common lexical environment. Do not load the fragments individually as `type="module"` or rearrange the manifest without regression testing.

```text
HTML views + styles + assets
          │
          ▼
UI / forms ─────► shared state & storage
          │
          ▼
registries ─────► generation controller ──► offline template engine / optional AI proxy
          │                                      │
          │                                      ▼
          └──────────────► converter       validated file map + README
                                 │               │
                                 └───────► editor / analysis / export / preview
```

## Where to make changes

| Task | Source location |
|---|---|
| Add technology or framework | `app/data/technology-registry.js` and capability rules |
| Add a template | `app/data/template-registry.js`, `app/ui/form-builder.js`, relevant engine unit and compatibility refinements |
| Change generator | `app/engine/generator.js` plus extended templates and refinements |
| Update README | `app/export/readme.js` |
| Change preview | `app/preview/web-preview.js` |
| Add diagnostics | `app/analysis/` and `app/ui/diagnostics-integration.js` |
| Update translations | `app/core/localization-data.js`, `app/i18n/localization.js`, localized strings in feature sources |
| Update appearance | `styles/` and `views/` |
| Change ZIP | `app/export/download-zip.js` |

Paths in the table are relative to `src/`. Some legacy behavior is refined later in the manifest; search all source units for a reassigned function before modifying its base implementation. Rebuild and run tests after changes.

## Suggested staged migration to independent ES modules

1. Extract pure data registries, validation and format helpers behind explicit exports and tests.
2. Move generation and conversion to pure functions that receive a structured request and return `{files, note}` or `{code, note}` without DOM reads. Preserve existing behavior with registry-wide fixtures.
3. Consolidate each override chain into its final implementation; remove compatibility captures only after regression tests pass.
4. Introduce a workspace store and explicit UI controller interfaces; isolate persistence and AI proxy adapters.
5. Migrate to native ES modules or a bundler while retaining the portable distribution as a build target. Consider workers for expensive analysis and conversion.
6. Add broader language/runtime tests, cross-browser CI and accessibility checks before claiming production readiness.

No new runtime dependencies or backend were introduced. Offline generation does not imply that generated projects can run without their own dependencies. Real AI calls need a configured proxy, and arbitrary code conversion is still limited to supported subsets.
