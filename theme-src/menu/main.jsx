import { createRoot } from 'react-dom/client'
import Slider from './Slider.jsx'
import './menu.css'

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
