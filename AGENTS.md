# Repository agent guidance

See `PERMISSIONS.md` for the repository's allowed, approval-required, and prohibited agent actions.

## Scope and permissions

- Work only inside this repository unless the user explicitly authorizes another location.
- Treat `.env`, credentials, tokens, private keys, and WordPress production data as sensitive. Do not print, copy, commit, or transmit them.
- Do not use network access, install or upgrade dependencies, change Git history, commit, push, publish releases, deploy, or modify remote services without explicit user approval for that action.
- Do not delete release artifacts or user changes. Preserve unrelated work in a dirty working tree.
- Generated files in `wordpress-plugin/*/dist/`, `release/`, and generated plugin metadata must be produced through the repository scripts, not hand-edited.

These are behavioral safeguards. Runtime filesystem and network defaults are defined in `.codex/config.toml`; host- or organization-level policy may enforce stricter limits.

## Project map

Read `ARCHITECTURE.md` when changing boundaries between WordPress/PHP, React, configuration, build tooling, or the release flow.

- `src/`: React source and CSS.
- `wordpress-plugin/<slug>/`: generated/installable WordPress plugin source.
- `module.config.json`: source of truth for plugin identity and release metadata.
- `templates/`: inputs used by `npm run setup`.
- `scripts/`: setup, packaging, manifest, and deployment automation.
- `.github/workflows/`: release automation.
- `release/`: generated ZIP files and update manifest.

## Engineering rules

- Keep the PHP function prefix, shortcode, text domain, plugin slug, DOM mount attribute, and Vite manifest entry consistent with `module.config.json`.
- Escape rendered output, sanitize remote manifest values, and retain the direct-access `ABSPATH` guard in PHP.
- Do not introduce WordPress globals in React. Pass future server data through an explicit, documented boundary.
- Keep the plugin compatible with the minimum WordPress and PHP versions declared in its headers and readme.
- Prefer source changes over edits to build artifacts. Keep changes minimal and scoped to the request.

## Verification

Use the `verify-plugin-change` skill for code or build changes. At minimum, run `npm run build`. When packaging or release behavior changes, also run `npm run package` and inspect the ZIP contents. Report commands run and any checks not run.

Use the `prepare-plugin-release` skill only when the user asks to prepare or perform a release. Preparing files does not authorize committing, pushing, deploying, publishing, or overwriting remote assets.
