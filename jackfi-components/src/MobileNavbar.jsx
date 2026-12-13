import { useCallback, useId, useState } from 'react'
import MobileDrawer from './MobileDrawer.jsx'

function isProducersLabel(label = '') {
  return label.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().includes('producator')
}

function displayLabel(label = '') {
  return label.replace(/^\s*-\s*/, '')
}

function ProducersMenu({ items, closeMenu }) {
  const groupedItems = items?.length === 1 && items[0].children?.length ? items[0] : null
  const heading = groupedItems?.label || 'Branduri'
  const brands = (groupedItems?.children || items || []).filter((item) => item.image)

  if (!brands.length) return null

  return (
    <ul className="sommerce-menu__list sommerce-menu__producer-grid" data-depth="1">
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

function MenuItem({ closeMenu, depth, item }) {
  const [submenuOpen, setSubmenuOpen] = useState(false)
  const hasChildren = Boolean(item.children?.length)
  const itemIsProducersMenu = depth === 0 && isProducersLabel(item.label)

  return (
    <li
      className={`sommerce-menu__item${item.current ? ' is-current' : ''}${hasChildren ? ' has-children' : ''}${submenuOpen ? ' is-submenu-open' : ''}${itemIsProducersMenu ? ' is-producers-menu' : ''}`}
    >
      <a
        aria-current={item.current ? 'page' : undefined}
        className="sommerce-menu__link"
        href={item.url}
        onClick={closeMenu}
      >
        <span>{displayLabel(item.label)}</span>
      </a>
      {hasChildren ? (
        <button
          aria-expanded={submenuOpen}
          aria-label={`${submenuOpen ? 'Collapse' : 'Expand'} ${item.label}`}
          className="sommerce-menu__submenu-toggle"
          onClick={() => setSubmenuOpen((value) => !value)}
          type="button"
        >
          <span aria-hidden="true" className="sommerce-menu__arrow" />
        </button>
      ) : null}
      {itemIsProducersMenu ? (
        <ProducersMenu items={item.children} closeMenu={closeMenu} />
      ) : (
        <MenuItems items={item.children} closeMenu={closeMenu} depth={depth + 1} parentUrl={item.url} />
      )}
    </li>
  )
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
