# WordPress React Module Template

This repository is a minimal React-powered WordPress plugin starter. Its
identity and release metadata live in [`module.config.json`](./module.config.json).

## Scaffold a module

Create a new source repository from this template, clone it, then run:

```sh
npm run setup
npm install
npm run build
npm run package
git add .
git commit -m "Scaffold module"
npm run deploy:module
```

`npm run setup` asks for the plugin name, unique WordPress slug, unique PHP
function prefix, GitHub owner, and release repository. It updates the shared
configuration, package metadata, generated plugin entry file, and plugin
readme. The release repository defaults to the current GitHub owner and plugin
slug. Commit the generated configuration and source before deploying;
all deploy commands require a clean working tree.

Each independently installed plugin must use its own slug, `Update URI`, and
PHP prefix. PHP functions share a global namespace across all plugins; never
reuse another plugin's prefix.

`npm run deploy:module` publishes this module. `npm run deploy` publishes the
Jack-fi Components plugin, and `npm run deploy:theme` publishes the Sommerce
theme. Each command creates and pushes its own versioned release tag.

The starter shortcode is the PHP prefix in brackets (for example, `[mrm]`).
Replace `src/App.jsx` and `src/style.css` with the module UI.

## Releases

The plugin, components, and theme release workflows publish GitHub Release
assets to `alexbran8/realeases-jackfi`, as configured in `module.config.json`.
Because that is separate from the source repository, add a `RELEASE_REPO_TOKEN`
Actions secret to the source repository. It must be allowed to create releases
and upload assets in the release repository, which must have a `main` branch.
The Components plugin and Sommerce theme check GitHub Releases for updates in
the WordPress Updates screen. Their repository must be public so WordPress can
read the release metadata without exposing a publishing token on the site.
Existing installations need to receive the version containing the updater
before WordPress can offer later updates.

The generated manifest URL is stable:

`https://github.com/<owner>/<release-repository>/releases/latest/download/update.json`

Make the source repository a GitHub template repository from its repository
Settings page (**General → Template repository**) before distributing it.
# wordpress-react-module-template

## Sommerce theme

The legacy Sommerce parent theme lives in `sommerce_legacy`. It has been
updated to avoid PHP constructs removed in PHP 8 and is syntax-checked against
PHP 8.4 in GitHub Actions.

Build WordPress-installable ZIP files with:

```sh
npm run package:theme
```

This creates `release/sommerce.zip` and `release/sommerce-child.zip`. In
WordPress, upload `sommerce.zip` under **Appearance → Themes → Add New → Upload
Theme**. If the site currently uses the included child theme, upload and
activate `sommerce-child.zip` after installing the parent.

### React navigation

The parent theme mounts a bundled React navigation in its header. WordPress
remains the source of truth: manage the items under **Appearance → Menus** and
assign the menu to the **Navigation** location. If that location has no assigned
menu, the component falls back to published pages. The component source lives
in `theme-src/menu`; `npm run build:theme-menu` writes the production bundle
into the theme before packaging.

### React homepage slider

The legacy LayerSlider shortcode has been replaced by the carousel bundled
with the theme. Manage it under **Homepage Slides** in WordPress: set a title,
optional description, featured image, optional slide link, and order. When no
slides are published, the carousel uses the five sample images included with
the theme.

To publish both ZIP files as GitHub release assets, commit all current work and
run:

```sh
npm run deploy:theme
```

The command selects the next version, updates `sommerce_legacy/style.css`,
commits it, and pushes a matching `theme-v…` tag. GitHub Actions validates the
theme with PHP 8.4 and publishes both ZIP files. Theme tags are intentionally
separate from the plugin's `v…` release tags.
