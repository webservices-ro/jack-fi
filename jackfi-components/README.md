# jackfi-components

Reusable React components for Jack-fi interfaces.

## Build

```sh
npm run build
```

The package emits an ES module and its stylesheet in `dist/`.

## Header

```jsx
import { Header } from 'jackfi-components'
import 'jackfi-components/style.css'

<Header data={headerData} />
```

`headerData` supports:

```js
{
  siteName: 'Jack-fi',
  homeUrl: '/',
  logoUrl: '/logo.png',
  description: '',
  utilityItems: [{ label: 'Contact', url: '/contact', icon: 'contact' }],
  searchAction: '/',
  cart: { count: 2, total: '196999 lei', url: '/cart' },
  menuItems: [{ id: 1, label: 'Home', url: '/', current: true, children: [] }],
}
```

Utility icons support `login`, `logout`, `showroom`, `contact`, and `how-to-buy`.
When `icon` is omitted, these icons are also inferred from their matching labels.

The package also exports `Menu` for standalone navigation use.

## WordPress

Build the standalone WordPress bundle from the repository root:

```sh
npm run build:components:wp
```

This writes the self-contained JavaScript and CSS assets into
`wordpress-plugin/jackfi-components/assets`. Install and activate that plugin,
then output a mount point from the theme:

```php
<div
    data-sommerce-header-root
    data-header="<?php echo esc_attr( wp_json_encode( $header_data ) ); ?>"
></div>
```

The plugin discovers and mounts all matching elements automatically. Its
browser bundle also exposes `window.JackfiComponents.mountHeader()` and
`window.JackfiComponents.mountHeaders()` for manual mounting.

To publish a versioned plugin ZIP as a GitHub Release, run this from the
repository root:

```sh
npm run deploy
```

The command prompts for a release version, updates the component package and
WordPress plugin version fields, commits and pushes a `components-v…` tag, and
GitHub Actions builds and publishes the ZIP. Keep the working tree clean before
running it.

# Theme colours

Override the package palette with CSS custom properties:

```css
:root {
  --jackfi-color-primary: #ef241d;
  --jackfi-color-primary-contrast: #fff;
  --jackfi-color-secondary: #7198b3;
  --jackfi-color-secondary-contrast: #fff;
  --jackfi-color-surface: #171717;
  --jackfi-color-surface-elevated: #222;
  --jackfi-color-surface-muted: #292929;
  --jackfi-color-text: #fff;
  --jackfi-color-text-muted: #bdbdbd;
  --jackfi-color-border: #303030;
}
```
