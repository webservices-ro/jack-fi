import { useCallback, useId, useLayoutEffect, useRef, useState } from 'react'
import MobileDrawer from './MobileDrawer.jsx'

function isProducersLabel(label = '') {
  return label.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().includes('producator')
}

function displayLabel(label = '') {
  return label.replace(/^\s*-\s*/, '')
}

function isSpecialOffersLabel(label = '') {
  return label.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().includes('oferte speciale')
}

function ProducersMenu({ items, closeMenu }) {
  const menuRef = useRef(null)
  const groupedItems = items?.length === 1 && items[0].children?.length ? items[0] : null
  const heading = groupedItems?.label || 'Branduri'
  const brands = (groupedItems?.children || items || []).filter((item) => item.image)

  useLayoutEffect(() => {
    const menu = menuRef.current
    const parent = menu?.closest('.is-producers-menu')
    if (!menu || !parent) return undefined

    const centerMenu = () => {
      const parentLeft = parent.getBoundingClientRect().left
      menu.style.setProperty('--sommerce-producer-center', `${window.innerWidth / 2 - parentLeft}px`)
    }

    centerMenu()
    window.addEventListener('resize', centerMenu)
    return () => window.removeEventListener('resize', centerMenu)
  }, [])

  if (!brands.length) return null

  return (
    <ul className="sommerce-menu__list sommerce-menu__producer-grid" data-depth="1" ref={menuRef}>
      <li className="sommerce-menu__producer-heading">{heading}</li>
      {brands.map((item) => (
        <li className="sommerce-menu__item" key={item.id ?? `${item.label}-${item.url}`}>
          <a
            aria-label={item.label}
            className="sommerce-menu__link"
            href={item.url}
            onClick={closeMenu}
            title={item.label}
          >
            <img alt={displayLabel(item.label)} className="sommerce-menu__brand-logo" loading="lazy" src={item.image} />
          </a>
        </li>
      ))}
    </ul>
  )
}

function MenuItems({ items, closeMenu, depth = 0, parentUrl = '' }) {
  if (!items?.length) return null

  return (
    <ul className="sommerce-menu__list" data-depth={depth}>
      {depth > 0 && parentUrl ? (
        <li className="sommerce-menu__view-all">
          <a href={parentUrl} onClick={closeMenu}>Vezi toate <span aria-hidden="true">→</span></a>
        </li>
      ) : null}
      {items.map((item) => (
        <MenuItem closeMenu={closeMenu} depth={depth} item={item} key={item.id ?? `${depth}-${item.label}-${item.url}`} />
      ))}
    </ul>
  )
}

function MenuLink({ closeMenu, depth, hasChildren = false, item, onParentClick }) {
  const isSpecialOffers = !depth && isSpecialOffersLabel(item.label)

  return (
    <a
      aria-current={item.current ? 'page' : undefined}
      className="sommerce-menu__link"
      href={item.url}
      onClick={hasChildren ? onParentClick : closeMenu}
    >
      {isSpecialOffers ? (
        <svg aria-hidden="true" className="sommerce-menu__sale-icon" viewBox="0 0 24 24">
          <path d="M2 14 14 2h8v8L10 22z" />
          <circle cx="17.5" cy="6.5" r="1.3" />
        </svg>
      ) : null}
      <span>{displayLabel(item.label)}</span>
      {hasChildren ? (
        <span
          aria-hidden="true"
          className={`sommerce-menu__arrow sommerce-menu__link-arrow${depth > 0 ? ' is-sideways' : ''}`}
        />
      ) : null}
    </a>
  )
}

function ParentMenuItem({ closeMenu, depth, item }) {
  const [submenuOpen, setSubmenuOpen] = useState(false)
  const itemIsProducersMenu = depth === 0 && isProducersLabel(item.label)
  const toggleFromLabel = (event) => {
    if (window.innerWidth <= 980) {
      event.preventDefault()
      event.stopPropagation()
      setSubmenuOpen((value) => !value)
    } else {
      closeMenu()
    }
  }

  return (
    <li
      className={`sommerce-menu__item has-children${item.current ? ' is-current' : ''}${submenuOpen ? ' is-submenu-open' : ''}${itemIsProducersMenu ? ' is-producers-menu' : ''}`}
    >
      <MenuLink closeMenu={closeMenu} depth={depth} hasChildren item={item} onParentClick={toggleFromLabel} />
      <button
        aria-expanded={submenuOpen}
        aria-label={`${submenuOpen ? 'Collapse' : 'Expand'} ${item.label}`}
        className="sommerce-menu__submenu-toggle"
        onClick={() => setSubmenuOpen((value) => !value)}
        type="button"
      >
        <span aria-hidden="true" className="sommerce-menu__arrow" />
      </button>
      {itemIsProducersMenu ? (
        <ProducersMenu items={item.children} closeMenu={closeMenu} />
      ) : (
        <MenuItems items={item.children} closeMenu={closeMenu} depth={depth + 1} parentUrl={item.url} />
      )}
    </li>
  )
}

function ChildMenuItem({ closeMenu, depth, item }) {
  return (
    <li className={`sommerce-menu__item${item.current ? ' is-current' : ''}`}>
      <MenuLink closeMenu={closeMenu} depth={depth} item={item} />
    </li>
  )
}

function MenuItem(props) {
  return props.item.children?.length ? <ParentMenuItem {...props} /> : <ChildMenuItem {...props} />
}

export default function MobileNavbar({ items, label = 'Menu' }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const closeMenu = useCallback(() => setOpen(false), [])

  return (
    <nav aria-label={label} className={`sommerce-menu${open ? ' is-open' : ''}`}>
      <button
        aria-controls={panelId}
        aria-expanded={open}
        className="sommerce-menu__toggle"
        onClick={() => setOpen((value) => !value)}
        type="button"
      >
        <span aria-hidden="true" className="sommerce-menu__toggle-icon"><i /><i /><i /></span>
        <span>{label}</span>
      </button>

      <MobileDrawer id={panelId} onClose={closeMenu} open={open} title="MENU">
        <MenuItems items={items} closeMenu={closeMenu} />
      </MobileDrawer>
    </nav>
  )
}
