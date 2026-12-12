import { useEffect, useId, useState } from 'react'

function isProducersLabel(label = '') {
  return label.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().includes('producator')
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
        <li className="sommerce-menu__item" key={item.id}>
          <a
            aria-label={item.label}
            className="sommerce-menu__link"
            href={item.url}
            onClick={closeMenu}
            title={item.label}
          >
            <img alt={item.label} className="sommerce-menu__brand-logo" loading="lazy" src={item.image} />
          </a>
        </li>
      ))}
    </ul>
  )
}

function MenuItems({ items, closeMenu, depth = 0 }) {
  if (!items?.length) return null

  return (
    <ul className="sommerce-menu__list" data-depth={depth}>
      {items.map((item) => {
        const itemIsProducersMenu = depth === 0 && isProducersLabel(item.label)

        return (
          <li
            className={`sommerce-menu__item${item.current ? ' is-current' : ''}${item.children?.length ? ' has-children' : ''}${itemIsProducersMenu ? ' is-producers-menu' : ''}`}
            key={item.id}
          >
            <a
              aria-current={item.current ? 'page' : undefined}
              className="sommerce-menu__link"
              href={item.url}
              onClick={closeMenu}
            >
              <span>{item.label}</span>
              {item.children?.length ? <span aria-hidden="true" className="sommerce-menu__arrow" /> : null}
            </a>
            {itemIsProducersMenu ? (
              <ProducersMenu items={item.children} closeMenu={closeMenu} />
            ) : (
              <MenuItems items={item.children} closeMenu={closeMenu} depth={depth + 1} />
            )}
          </li>
        )
      })}
    </ul>
  )
}

export default function Menu({ items, label = 'Menu' }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  useEffect(() => {
    if (!open) return undefined

    const previousOverflow = document.body.style.overflow
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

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

      <button
        aria-label="Close menu"
        className="sommerce-menu__backdrop"
        onClick={() => setOpen(false)}
        tabIndex={open ? 0 : -1}
        type="button"
      />

      <div aria-modal={open ? 'true' : undefined} className="sommerce-menu__panel" id={panelId} role={open ? 'dialog' : undefined}>
        <div className="sommerce-menu__drawer-header">
          <strong>MENU</strong>
          <button aria-label="Close menu" className="sommerce-menu__close" onClick={() => setOpen(false)} type="button">×</button>
        </div>
        <MenuItems items={items} closeMenu={() => setOpen(false)} />
      </div>
    </nav>
  )
}
