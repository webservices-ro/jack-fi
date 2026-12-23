import { createRoot } from 'react-dom/client'
import Slider from './Slider.jsx'
import ProductCard from '../../jackfi-components/src/ProductCard.jsx'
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

document.querySelectorAll('[data-sommerce-product-card-root]').forEach((element) => {
  let data = {}
  try {
    data = JSON.parse(element.dataset.sommerceProductCard || '{}')
  } catch {
    // Keep the card empty instead of breaking the page.
  }
  createRoot(element).render(<ProductCard data={data} />)
})
