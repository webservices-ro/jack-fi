export default function MobileGalleryControls({ current, total, onPrevious, onNext }) {
  return <div className="jackfi-product-gallery__mobile-controls">
    <button className="jackfi-product-gallery__arrow is-previous" type="button" onClick={onPrevious} aria-label="Imaginea anterioară" />
    <strong className="jackfi-product-gallery__mobile-counter">{current} / {total}</strong>
    <button className="jackfi-product-gallery__arrow is-next" type="button" onClick={onNext} aria-label="Imaginea următoare" />
  </div>
}
