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

The package also exports `Menu` for standalone navigation use.
