import { createRoot } from 'react-dom/client'
import Menu from './Menu.jsx'
import './menu.css'

document.querySelectorAll('[data-sommerce-menu-root]').forEach((element) => {
  let items = []

  try {
    items = JSON.parse(element.dataset.menuItems || '[]')
  } catch {
    // Keep an empty navigation instead of breaking the rest of the theme.
  }

  createRoot(element).render(
    <Menu items={items} label={element.dataset.menuLabel || 'Menu'} />,
  )
})
