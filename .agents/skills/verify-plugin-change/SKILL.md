---
name: verify-plugin-change
description: Verify code, configuration, build, or packaging changes in this WordPress React plugin repository before handing them off.
---

# Verify Plugin Change

Inspect the diff and choose checks proportional to the affected boundary. Do not change versions, package a release, deploy, or access external services merely to verify a change.

1. Check `git status --short` and preserve unrelated user changes.
2. For React, CSS, configuration, template, or build-tool changes, run `npm run build`.
3. For PHP changes, run `php -l` on each changed PHP file when PHP is installed. Also inspect WordPress escaping, sanitization, capability and nonce checks where applicable, and compatibility with the declared minimum PHP version.
4. For mount or identity changes, confirm agreement among `module.config.json`, the PHP shortcode and mount attribute, `src/main.jsx`, package metadata, and templates.
5. For packaging or release-script changes, run `npm run package`, list the resulting ZIP contents without extracting over the working tree, and confirm it contains one plugin root with the entry PHP file, `readme.txt`, and Vite `dist/` assets.
6. Review the final diff for generated artifacts, secrets, accidental dependency churn, and unrelated edits.

Report which checks passed, which were skipped, and why. A successful build alone does not authorize a release or deployment.
