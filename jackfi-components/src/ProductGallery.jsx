import { useEffect, useRef, useState } from 'react'
import './ProductGallery.css'
import MobileGalleryControls from './MobileGalleryControls'

export default function ProductGallery({ data = {} }) {
  const { title = '', images = [], thumbnailOnly = false } = data
  const [selected, setSelected] = useState(0)
  const [open, setOpen] = useState(false)
  const [enlarged, setEnlarged] = useState(false)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const touchStart = useRef(null)
  const panStart = useRef(null)
  const modalThumbnails = useRef(null)
  const image = images[selected] || images[0]
  const closeModal = () => {
    setOpen(false)
    setEnlarged(false)
    setPan({ x: 0, y: 0 })
    panStart.current = null
  }
  useEffect(() => {
    if (!open) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeModal()
        return
      }
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      const offset = event.key === 'ArrowLeft' ? -1 : 1
      setSelected((current) => (current + offset + images.length) % images.length)
      setEnlarged(false)
      setPan({ x: 0, y: 0 })
      panStart.current = null
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [images.length, open])
  useEffect(() => {
    if (!open || !window.matchMedia('(max-width: 600px)').matches) return
    const selectedThumbnail = modalThumbnails.current?.querySelector('.is-selected')
    selectedThumbnail?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
  }, [open, selected])
  if (!image) return null
  const choose = (index) => { setSelected(index); setEnlarged(false); setPan({ x: 0, y: 0 }); panStart.current = null }
  const toggleEnlarged = () => { setEnlarged((value) => !value); setPan({ x: 0, y: 0 }); panStart.current = null }
  const handleModalMouseDown = (event) => {
    if (event.target !== event.currentTarget) return
    if (enlarged) {
      setEnlarged(false)
      setPan({ x: 0, y: 0 })
      return
    }
    closeModal()
  }
  const panImage = (event) => {
    if (!enlarged) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height
    setPan({ x: (0.5 - x) * 40, y: (0.5 - y) * 40 })
  }
  const startSwipe = (event) => {
    const touch = event.touches[0]
    if (enlarged) {
      panStart.current = { x: touch.clientX, y: touch.clientY, pan }
      touchStart.current = null
      return
    }
    touchStart.current = { x: touch.clientX, y: touch.clientY }
  }
  const panTouch = (event) => {
    if (!enlarged || !panStart.current) return
    const touch = event.touches[0]
    const bounds = event.currentTarget.getBoundingClientRect()
    if (!bounds.width || !bounds.height) return

    const clamp = (value) => Math.max(-20, Math.min(20, value))
    setPan({
      x: clamp(panStart.current.pan.x + ((touch.clientX - panStart.current.x) / bounds.width) * 100),
      y: clamp(panStart.current.pan.y + ((touch.clientY - panStart.current.y) / bounds.height) * 100),
    })
  }
  const finishSwipe = (event) => {
    if (enlarged) {
      panStart.current = null
      touchStart.current = null
      return
    }
    if (!touchStart.current) return
    const touch = event.changedTouches[0]
    const deltaX = touch.clientX - touchStart.current.x
    const deltaY = touch.clientY - touchStart.current.y
    touchStart.current = null
    if (images.length < 2) return
    if (Math.abs(deltaX) < 40 || Math.abs(deltaX) <= Math.abs(deltaY)) return
    move(deltaX < 0 ? 1 : -1)
  }
  const move = (offset) => choose((selected + offset + images.length) % images.length)
  const tiles = (className = '') => <div ref={className.includes('modal') ? modalThumbnails : undefined} className={`jackfi-product-gallery__tiles ${className}`}>
    {images.map((item, index) => <button className={index === selected ? 'is-selected' : ''} type="button" key={`${className}-${item.src}-${index}`} onClick={() => {
      choose(index)
      if (thumbnailOnly) setOpen(true)
    }} aria-label={`Imaginea ${index + 1}`}><img src={item.thumbnail || item.src} alt="" /></button>)}
  </div>
  return <div className={`jackfi-product-gallery${thumbnailOnly ? ' jackfi-product-gallery--thumbnails-only' : ''}`}>
    {thumbnailOnly ? tiles('jackfi-product-gallery__tiles--grid') : <>
      <button className="jackfi-product-gallery__main" type="button" onClick={() => setOpen(true)} aria-label={`Mărește imaginea pentru ${title}`}><img src={image.src} alt={image.alt || title} /></button>
      {images.length > 1 && tiles()}
    </>}
    {open && <div className={`jackfi-product-gallery__modal${enlarged ? ' is-enlarged' : ''}`} role="dialog" aria-modal="true" aria-label={title} onMouseDown={handleModalMouseDown}>
      <div className="jackfi-product-gallery__dialog">
        <strong className="jackfi-product-gallery__counter">{selected + 1} / {images.length}</strong>
        <h2 className="jackfi-product-gallery__title">{title}</h2>
        <button className="jackfi-product-gallery__close" type="button" onClick={closeModal} aria-label="Închide">×</button>
        <div className="jackfi-product-gallery__viewer-row">
          <div className={`jackfi-product-gallery__viewer${enlarged ? ' is-pannable' : ''}`} onMouseDown={handleModalMouseDown} onMouseMove={panImage} onMouseLeave={() => enlarged && setPan({ x: 0, y: 0 })} onTouchStart={startSwipe} onTouchMove={panTouch} onTouchEnd={finishSwipe}>
            {images.length > 1 && <><button className="jackfi-product-gallery__arrow is-previous" type="button" onClick={() => move(-1)} aria-label="Imaginea anterioară">‹</button><button className="jackfi-product-gallery__arrow is-next" type="button" onClick={() => move(1)} aria-label="Imaginea următoare">›</button></>}
            <div className="jackfi-product-gallery__image-control">
              <img src={image.src} alt={image.alt || title} style={{ transform: `translate(${pan.x}%, ${pan.y}%)${enlarged ? ' scale(1.4)' : ''}` }} />
              <button className="jackfi-product-gallery__enlarge" type="button" onClick={toggleEnlarged} aria-label="Mărește imaginea">⌕</button>
            </div>
          </div>
        </div>
        {images.length > 1 && tiles('jackfi-product-gallery__tiles--modal')}
        {images.length > 1 && <MobileGalleryControls current={selected + 1} total={images.length} onPrevious={() => move(-1)} onNext={() => move(1)} />}
      </div>
    </div>}
  </div>
}
