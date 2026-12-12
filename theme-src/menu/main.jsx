import { createRoot } from 'react-dom/client'
import { Header } from 'jackfi-components'
import Footer from './Footer.jsx'
import Slider from './Slider.jsx'
import './menu.css'

document.querySelectorAll('[data-sommerce-header-root]').forEach((element) => {
  let data = {}

  try {
    data = JSON.parse(element.dataset.header || '{}')
  } catch {
    // Keep a minimal header instead of breaking the page.
  }

  createRoot(element).render(<Header data={data} />)
})

document.querySelectorAll('[data-sommerce-slider-root]').forEach((element) => {
  let slides = []

  try {
    slides = JSON.parse(element.dataset.slides || '[]')
  } catch {
    // Keep an empty slider instead of breaking the rest of the theme.
  }

  createRoot(element).render(
    <Slider slides={slides} label={element.dataset.sliderLabel || 'Homepage highlights'} />,
  )
})

document.querySelectorAll('[data-sommerce-footer-root]').forEach((element) => {
  let data = {}

  try {
    data = JSON.parse(element.dataset.footer || '{}')
  } catch {
    // Keep an empty footer shell instead of breaking the page.
  }

  createRoot(element).render(<Footer data={data} />)
})
