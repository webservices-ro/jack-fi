import { useEffect, useState } from 'react'
import Menu from './Menu.jsx'
import './header.css'

function utilityIconName(item) {
  if (item.icon && item.icon !== 'lock') return item.icon
  if (item.icon === 'lock') return /login/i.test(item.label) ? 'login' : 'logout'

  const label = item.label.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  if (label.includes('logout') || label.includes('deconect')) return 'logout'
  if (label.includes('login') || label.includes('autentif')) return 'login'
  if (label.includes('showroom')) return 'showroom'
  if (label.includes('contact')) return 'contact'
  if (label.includes('cum cumpar')) return 'how-to-buy'
  return ''
}

function UtilityIcon({ name }) {
  if (!name) return null

  const paths = {
    login: <><path d="M10 5V3h8v18h-8v-2" /><path d="m3 12 4-4m-4 4 4 4m-4-4h11" /></>,
    logout: <><path d="M14 5V3H6v18h8v-2" /><path d="m21 12-4-4m4 4-4 4m4-4H10" /></>,
    showroom: <><path d="M4 10h16l-2-6H6l-2 6Z" /><path d="M5 10v10h14V10M9 20v-6h6v6" /><path d="M4 10c0 2 3 2 4 0 1 2 3 2 4 0 1 2 3 2 4 0 1 2 4 2 4 0" /></>,
    contact: <><path d="M3 5h18v14H3z" /><path d="m3 6 9 7 9-7" /></>,
    'how-to-buy': <><path d="M4 5h2l2 10h9l2-7H7" /><circle cx="10" cy="19" r="1" /><circle cx="17" cy="19" r="1" /><path d="M14 3a3 3 0 0 1 0 5c-1 .5-1 1-1 2m0 2h.01" /></>,
  }

  return (
    <svg aria-hidden="true" className="sommerce-header__utility-icon" fill="none" viewBox="0 0 24 24">
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7">{paths[name]}</g>
    </svg>
  )
}

export default function Header({ data = {} }) {
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 981px)').matches,
  )
  const {
    siteName = 'Jack-fi', homeUrl = '/', logoUrl = '', description = '',
    utilityItems = [], searchAction = '/', cart = null, menuItems = [],
  } = data

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 981px)')
    const updateDesktopState = (event) => setIsDesktop(event.matches)

    desktopQuery.addEventListener('change', updateDesktopState)
    return () => desktopQuery.removeEventListener('change', updateDesktopState)
  }, [])

  return (
    <div className={isDesktop ? 'sommerce-header sommerce-header--modern' : 'sommerce-header'}>
      <div className="sommerce-header__container">
        <div className="sommerce-header__inner">
        <nav aria-label="Utility navigation" className="sommerce-header__utility">
          {utilityItems.map((item) => {
            const iconName = utilityIconName(item)
            return (
              <a className={iconName ? `has-icon is-${iconName}` : ''} href={item.url} key={`${item.label}-${item.url}`}>
                <UtilityIcon name={iconName} />
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="sommerce-header__middle">
          <a className="sommerce-header__logo" href={homeUrl} title={siteName}>
            {logoUrl ? <img alt={`${siteName} logo`} src={logoUrl} /> : <span>{siteName}</span>}
            {description && <small>{description}</small>}
          </a>

          <form action={searchAction} className="sommerce-header__search" method="get" role="search">
            <label className="screen-reader-text" htmlFor="sommerce-header-search">Search</label>
            <input id="sommerce-header-search" name="s" placeholder="Caută produse sau branduri..." type="search" />
            <input name="post_type" type="hidden" value="product" />
            <button aria-label="Caută" type="submit">
              <svg aria-hidden="true" className="sommerce-header__search-icon" viewBox="0 0 24 24">
                <circle cx="10" cy="10" r="7.5" />
                <path d="m16 16 6 6" />
              </svg>
            </button>
          </form>

          {cart && (
            <a className="sommerce-header__cart" href={cart.url}>
              <span className="sommerce-header__cart-icon-wrap">
                <svg aria-hidden="true" className="sommerce-header__cart-icon" viewBox="0 0 24 24">
                  <path d="M1 3h3l3 13h13l2-10H5" />
                  <circle cx="9" cy="20" r="1.5" />
                  <circle cx="18" cy="20" r="1.5" />
                </svg>
                {cart.count ? <b className="sommerce-header__cart-count">{cart.count}</b> : null}
              </span>
              <span className="sommerce-header__cart-copy"><small>Coșul meu</small><strong>{cart.total}</strong></span>
              <span className="sommerce-header__cart-mobile-summary">{cart.total}</span>
            </a>
          )}
        </div>

          <div className="sommerce-header__menu">
            <Menu items={menuItems} label="MENU" />
          </div>
        </div>
      </div>
    </div>
  )
}
