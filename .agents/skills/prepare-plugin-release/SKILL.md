---
name: prepare-plugin-release
description: Prepare and validate a versioned WordPress plugin package when the user explicitly asks for release preparation or publishing.
---

# Prepare Plugin Release

Distinguish local preparation from external publication. The request to prepare a release permits local version and artifact changes; committing, pushing, running `npm run deploy`, creating a GitHub release, or replacing remote assets each require explicit authorization.

1. Read `RELEASE.md`, `module.config.json`, `package.json`, and the relevant scripts before changing release state.
2. Require the intended semantic version or bump type to be clear. Do not guess between patch, minor, and major.
3. Confirm the working tree state. Do not overwrite or bundle unrelated user changes.
4. Apply the repository's version command or documented release process so package, plugin, readme, and manifest versions remain aligned.
5. Use the `verify-plugin-change` workflow, including `npm run package` and ZIP-content inspection.
6. Inspect `release/update.json` for the expected version, download URL, requirements, and details URL.
7. Summarize local artifacts and the exact external actions still pending.

Stop before any commit, push, deploy, publication, tag, or remote mutation unless the user explicitly requested that action and its prerequisites are satisfied.
