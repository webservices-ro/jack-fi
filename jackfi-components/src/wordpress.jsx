import { createRoot } from 'react-dom/client'
import Header from './Header.jsx'

const mountedRoots = new WeakMap()

export function mountHeader(element) {
  if (!element || mountedRoots.has(element)) return mountedRoots.get(element)

  let data = {}

  try {
    data = JSON.parse(element.dataset.header || '{}')
  } catch {
    // Render safe defaults when WordPress supplies invalid JSON.
  }

  const root = createRoot(element)
  root.render(<Header data={data} />)
  mountedRoots.set(element, root)
  return root
}

export function mountHeaders(scope = document) {
  scope.querySelectorAll('[data-sommerce-header-root]').forEach(mountHeader)
}

export function unmountHeader(element) {
  const root = mountedRoots.get(element)
  if (!root) return

  root.unmount()
  mountedRoots.delete(element)
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => mountHeaders(), { once: true })
} else {
  mountHeaders()
}
