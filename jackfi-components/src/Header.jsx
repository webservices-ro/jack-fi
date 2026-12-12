import Menu from './Menu.jsx'
import './header.css'

export default function Header({ data = {} }) {
  const {
    siteName = 'Jack-fi', homeUrl = '/', logoUrl = '', description = '',
    utilityItems = [], searchAction = '/', cart = null, menuItems = [],
  } = data

  return (
    <div className="sommerce-header">
      <div className="sommerce-header__container">
        <div className="sommerce-header__inner">
        <a className="sommerce-header__logo" href={homeUrl} title={siteName}>
          {logoUrl ? <img alt={`${siteName} logo`} src={logoUrl} /> : <span>{siteName}</span>}
          {description && <small>{description}</small>}
        </a>

        <nav aria-label="Utility navigation" className="sommerce-header__utility">
          {utilityItems.map((item) => (
            <a className={item.icon ? `has-icon is-${item.icon}` : ''} href={item.url} key={`${item.label}-${item.url}`}>
              {item.icon === 'lock' && <span aria-hidden="true">▣</span>}
              {item.icon === 'contact' && <span aria-hidden="true">✎</span>}
              {item.label}
            </a>
          ))}
        </nav>

        <form action={searchAction} className="sommerce-header__search" method="get" role="search">
          <label className="screen-reader-text" htmlFor="sommerce-header-search">Search</label>
          <input id="sommerce-header-search" name="s" placeholder="search" type="search" />
          <button aria-label="Submit search" type="submit">→</button>
        </form>

        {cart && (
          <a className="sommerce-header__cart" href={cart.url}>
            <span aria-hidden="true" className="sommerce-header__cart-icon">🛒</span>
            <span>{cart.count} {cart.count === 1 ? 'item' : 'items'}: {cart.total}</span>
          </a>
        )}

          <div className="sommerce-header__menu">
            <Menu items={menuItems} label="MENU" />
          </div>
        </div>
      </div>
    </div>
  )
}
