import { createRoot } from 'react-dom/client'
import { Header } from '../jackfi-components/src/index.js'
import './menu/menu.css'

const menuItems = [
  { id: 1, label: 'Home', url: '#', current: true, children: [] },
  { id: 2, label: 'Hifi HighEnd', url: '#', children: [
    { id: 21, label: 'Amplificatoare', url: '#', children: [] },
    { id: 22, label: 'Surse audio', url: '#', children: [] },
  ] },
  { id: 3, label: 'Boxe & Sisteme', url: '#', children: [
    { id: 31, label: 'Boxe', url: '#', children: [
      { id: 311, label: 'Boxe de podea', url: '#', children: [] },
      { id: 312, label: 'Electrostatice', url: '#', children: [] },
    ] },
  ] },
  { id: 4, label: 'Cabluri&Anexe', url: '#', children: [] },
  { id: 5, label: 'Producatori', url: '#', children: [] },
  { id: 6, label: 'BLOG', url: '#', children: [] },
  { id: 7, label: 'Oferte Speciale', url: '#', children: [] },
]

const data = {
  siteName: 'Jack-fi',
  homeUrl: '#',
  logoUrl: '/sommerce_legacy/images/footer-logo.png',
  utilityItems: [
    { label: 'Login / Register', url: '#', icon: 'lock' },
    { label: 'Showroom', url: '#', icon: '' },
    { label: 'Contact', url: '#', icon: 'contact' },
    { label: 'Cum Cumpar', url: '#', icon: '' },
  ],
  searchAction: '#',
  cart: { count: 0, total: '0 lei', url: '#' },
  menuItems,
}

createRoot(document.getElementById('header-preview-root')).render(<Header data={data} />)
