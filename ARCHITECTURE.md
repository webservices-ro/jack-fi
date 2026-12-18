# Architecture

## Overview

This repository builds a React application into a self-updating WordPress plugin. WordPress owns discovery, lifecycle, shortcode rendering, asset registration, and update metadata. React owns the browser UI mounted into each shortcode container.

```text
module.config.json
    | setup/templates
    v
WordPress plugin PHP --shortcode--> mount element
    |                                  |
    | reads Vite manifest              | selected by src/main.jsx
    v                                  v
dist/.vite/manifest.json ----------> React application
    |
    v
package script --> release/<slug>-<version>.zip
    |
    v
update.json + GitHub Release assets --> WordPress update checks
```

## Components and boundaries

### Configuration and scaffolding

`module.config.json` is the canonical plugin identity. `scripts/setup.mjs` applies it to `package.json`, the PHP plugin entry point, and the WordPress readme using files in `templates/`. Slugs and PHP prefixes are compatibility identifiers; changing them can break installed shortcodes, update routing, DOM mounting, or coexistence with other plugins.

### React application

`src/main.jsx` is the Vite entry point. It imports the shared configuration, locates every `data-<slug>-root` element, and mounts `App` independently. `src/App.jsx` and `src/style.css` contain the starter UI.

The React layer must not assume it runs on a standalone page. It can be mounted multiple times and shares the host WordPress page with themes and other plugins, so styles and selectors should remain scoped.

### WordPress integration

`wordpress-plugin/<slug>/<slug>.php` is the plugin bootstrap. It rejects direct execution, defines plugin paths and version constants, fetches the remote update manifest, integrates with WordPress update APIs, registers hashed Vite assets, and exposes the mounting shortcode.

PHP is the trust boundary. Values from remote manifests or future HTTP requests must be validated and sanitized before reaching WordPress APIs or HTML.

The footer mount payload may include the configured newsletter form action, method, email field name, and sanitized hidden fields. React submits directly to the configured signup endpoint; Mailchimp API credentials are not exposed to the browser.

### Build, package, and release

Vite produces hashed assets and a manifest. `scripts/package-plugin.sh` builds the installable ZIP under `release/`. `scripts/create-update-manifest.mjs` generates update metadata. `scripts/deploy.sh` and `.github/workflows/release-plugin.yml` coordinate GitHub releases.

Release files are derived artifacts. Change their source or scripts, rebuild them, and verify that the ZIP has one plugin directory containing the PHP entry file, readme, and `dist/` assets.

## Dependency direction

- Configuration may feed setup, build, PHP generation, and release tooling.
- WordPress may expose a deliberate browser configuration/data boundary to React.
- React must not import PHP or release tooling.
- Release tooling consumes configuration and built plugin output; application code must not depend on release artifacts.

## Change checklist

- UI-only: update `src/`; verify a production build and scoped mounting/styles.
- Plugin integration: update templates and regenerate when the change must survive `npm run setup`; verify PHP syntax where PHP is available.
- Identity metadata: update `module.config.json`, run setup, and inspect every generated identifier.
- Packaging/release: verify the build, ZIP layout, version agreement, manifest URLs, and clean-tree assumptions before any external action.
