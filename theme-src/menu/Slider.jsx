import { useEffect, useRef, useState } from 'react'

export default function Slider({ slides, label = 'Homepage highlights' }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchStart = useRef(null)
  const total = slides.length

  const show = (index) => {
    if (!total) return
    setActive((index + total) % total)
  }

  useEffect(() => {
    if (paused || total < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = window.setInterval(() => setActive((index) => (index + 1) % total), 6000)
    return () => window.clearInterval(timer)
  }, [paused, total])

  if (!total) return null

  return (
    <section
      aria-label={label}
      className="sommerce-slider"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false)
      }}
      onFocus={() => setPaused(true)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchEnd={(event) => {
        if (touchStart.current === null) return
        const distance = event.changedTouches[0].clientX - touchStart.current
        if (Math.abs(distance) > 45) show(active + (distance < 0 ? 1 : -1))
        touchStart.current = null
      }}
      onTouchStart={(event) => { touchStart.current = event.changedTouches[0].clientX }}
    >
      <div aria-live="polite" className="sommerce-slider__track">
        {slides.map((slide, index) => {
          const content = (
            <>
              <img alt={slide.alt || ''} className="sommerce-slider__image" src={slide.image} />
              {(slide.title || slide.description) && (
                <span className="sommerce-slider__caption">
                  {slide.title && <strong>{slide.title}</strong>}
                  {slide.description && <span>{slide.description}</span>}
                </span>
              )}
            </>
          )

          return (
            <article
              aria-hidden={index !== active}
              className={`sommerce-slider__slide${index === active ? ' is-active' : ''}`}
              key={slide.id || slide.image}
            >
              {slide.url ? <a href={slide.url}>{content}</a> : content}
            </article>
          )
        })}
      </div>

      {total > 1 && (
        <>
          <button aria-label="Previous slide" className="sommerce-slider__arrow is-previous" onClick={() => show(active - 1)} type="button">‹</button>
          <button aria-label="Next slide" className="sommerce-slider__arrow is-next" onClick={() => show(active + 1)} type="button">›</button>
          <div className="sommerce-slider__dots">
            {slides.map((slide, index) => (
              <button
                aria-label={`Show slide ${index + 1}`}
                aria-pressed={index === active}
                className={index === active ? 'is-active' : ''}
                key={slide.id || slide.image}
                onClick={() => show(index)}
                type="button"
              />
            ))}
            <button
              aria-label={paused ? 'Resume slideshow' : 'Pause slideshow'}
              className="sommerce-slider__pause"
              onClick={() => setPaused((value) => !value)}
              type="button"
            >{paused ? '▶' : 'Ⅱ'}</button>
          </div>
        </>
      )}
    </section>
  )
}
