import { useEffect } from 'react'

export default function MobileDrawer({ children, id, open, onClose, title = 'MENU' }) {
  useEffect(() => {
    if (!open) return undefined

    const previousOverflow = document.body.style.overflow
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  return (
    <>
      <button
        aria-label={`Close ${title.toLowerCase()}`}
        className="jackfi-drawer__backdrop"
        onClick={onClose}
        tabIndex={open ? 0 : -1}
        type="button"
      />

      <div
        aria-label={title}
        aria-modal={open ? 'true' : undefined}
        className="jackfi-drawer__panel sommerce-menu__panel"
        id={id}
        role={open ? 'dialog' : undefined}
      >
        <div className="jackfi-drawer__header">
          <strong>{title}</strong>
          <button aria-label={`Close ${title.toLowerCase()}`} className="jackfi-drawer__close" onClick={onClose} type="button">×</button>
        </div>
        {children}
      </div>
    </>
  )
}
