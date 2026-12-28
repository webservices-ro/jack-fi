import { useEffect, useState } from 'react'
import HeaderDesktop from './HeaderDesktop.jsx'
import HeaderMobile from './HeaderMobile.jsx'
import './header.css'

export default function Header({ data = {} }) {
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 981px)').matches,
  )
  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 981px)')
    const updateDesktopState = (event) => setIsDesktop(event.matches)

    desktopQuery.addEventListener('change', updateDesktopState)
    return () => desktopQuery.removeEventListener('change', updateDesktopState)
  }, [])

  return isDesktop ? <HeaderDesktop data={data} /> : <HeaderMobile data={data} />
}
