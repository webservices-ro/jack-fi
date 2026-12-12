import { useEffect, useId, useState } from 'react'

function isProducersLabel(label = '') {
  return label.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().includes('producator')
}

function MenuItems({ items, closeMenu, depth = 0, producersMenu = false }) {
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
            {producersMenu && item.image ? (
              <img alt="" className="sommerce-menu__brand-logo" loading="lazy" src={item.image} />
            ) : null}
            <span>{item.label}</span>
            {item.children?.length ? (
              <span aria-hidden="true" className="sommerce-menu__arrow" />
            ) : null}
          </a>
          <MenuItems
            items={item.children}
            closeMenu={closeMenu}
            depth={depth + 1}
            producersMenu={producersMenu || itemIsProducersMenu}
          />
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

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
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
        <span aria-hidden="true" className="sommerce-menu__toggle-icon">
          <i />
          <i />
          <i />
        </span>
        <span>{label}</span>
      </button>

      <div className="sommerce-menu__panel" id={panelId}>
        <MenuItems items={items} closeMenu={() => setOpen(false)} />
      </div>
    </nav>
  )
}
