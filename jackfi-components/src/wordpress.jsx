import { createRoot } from 'react-dom/client'
import Footer from './Footer.jsx'
import Header from './Header.jsx'
import ProductCard from './ProductCard.jsx'
import ProductGallery from './ProductGallery.jsx'

const mountedRoots = new WeakMap()
const componentDefinitions = [
  { Component: Header, dataKey: 'header', selector: '[data-sommerce-header-root]' },
  { Component: Footer, dataKey: 'footer', selector: '[data-sommerce-footer-root]' },
  { Component: ProductCard, dataKey: 'sommerceProductCard', selector: '[data-sommerce-product-card-root]' },
  { Component: ProductGallery, dataKey: 'sommerceProductGallery', selector: '[data-sommerce-product-gallery-root]' },
]

function readComponentData(element, dataKey) {
  try {
    return JSON.parse(element.dataset[dataKey] || '{}')
  } catch {
    return {}
  }
}

export function mountComponent(element, Component, dataKey) {
  if (!element || mountedRoots.has(element)) return mountedRoots.get(element)

  const root = createRoot(element)
  root.render(<Component data={readComponentData(element, dataKey)} />)
  mountedRoots.set(element, root)
  return root
}

export function mountComponents(scope = document) {
  componentDefinitions.forEach(({ Component, dataKey, selector }) => {
    if (scope.matches?.(selector)) mountComponent(scope, Component, dataKey)
    scope.querySelectorAll?.(selector).forEach((element) => mountComponent(element, Component, dataKey))
  })
}

export function unmountComponent(element) {
  const root = mountedRoots.get(element)
  if (!root) return

  root.unmount()
  mountedRoots.delete(element)
}

// Backwards-compatible helpers for integrations that mount one component manually.
export const mountHeader = (element) => mountComponent(element, Header, 'header')
export const mountFooter = (element) => mountComponent(element, Footer, 'footer')
export const mountHeaders = (scope = document) => scope.querySelectorAll('[data-sommerce-header-root]').forEach(mountHeader)
export const mountFooters = (scope = document) => scope.querySelectorAll('[data-sommerce-footer-root]').forEach(mountFooter)
export const unmountHeader = unmountComponent
export const unmountFooter = unmountComponent

function startComponentApp() {
  mountComponents()

  // Mount roots inserted later by page builders, AJAX navigation, or WooCommerce.
  const observer = new MutationObserver((mutations) => {
    mutations.forEach(({ addedNodes }) => {
      addedNodes.forEach((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) mountComponents(node)
      })
    })
  })

  observer.observe(document.body, { childList: true, subtree: true })
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startComponentApp, { once: true })
} else {
  startComponentApp()
}
