import { Footer, Header, ProductCard } from '../jackfi-components/src/index.js'
import ProductGallery from '../jackfi-components/src/ProductGallery.jsx'
const testImageFiles = import.meta.glob('../test-images/*.{jpg,jpeg,png}', { eager: true, query: '?url', import: 'default' })
const testImageUrls = Object.entries(testImageFiles)
  .sort(([first], [second]) => first.localeCompare(second))
  .map(([, url]) => url)

const logo = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 120"><text x="180" y="72" text-anchor="middle" fill="white" font-family="Arial,sans-serif" font-size="64" font-weight="700">Jack-<tspan fill="#ef241d">fi</tspan></text><text x="180" y="104" text-anchor="middle" fill="#ef241d" font-family="Arial,sans-serif" font-size="28">★ ★ ★ ★ ★</text></svg>`)}`

const menuItems = [
  { label: 'Home', url: '#home', current: true },
  { label: 'Hifi HighEnd', url: '#hifi', children: [
    { label: 'Pick-Up (componente)', url: '#pickup', children: [
      { label: 'Pick-Up', url: '#pickup' },
      { label: 'Tonearm (braț pick-up)', url: '#tonearm' },
      { label: 'Cartridges (doze)', url: '#cartridges' },
    ] },
    { label: 'Network Player/Streamer', url: '#streamer' },
    { label: 'Internet radio', url: '#radio' },
    { label: 'Hard Disk Player', url: '#player' },
    { label: 'All in One', url: '#all-in-one' },
    { label: 'Bluetooth DAC', url: '#bluetooth-dac' },
    { label: 'DAC', url: '#dac' },
    { label: 'CD / SACD Player', url: '#cd-player' },
  ] },
  { label: 'Boxe & Sisteme', url: '#boxe', children: [
    { label: 'Boxe pasive & subwoofer', url: '#boxe-pasive' },
    { label: 'Boxe amplificate', url: '#boxe-amplificate' },
  ] },
  { label: 'Cabluri & Anexe', url: '#cabluri' },
  { label: 'Producători', url: '#producatori' },
  { label: 'Blog', url: '#blog' },
  { label: 'Oferte Speciale', url: '#oferte' },
  { label: 'Login', url: '#login', icon: 'login' },
  { label: 'Logout', url: '#logout', icon: 'logout' },
  { label: 'Showroom', url: '#showroom', icon: 'showroom' },
  { label: 'Contact', url: '#contact', icon: 'contact' },
  { label: 'Cum cumpăr', url: '#cum-cumpar', icon: 'how-to-buy' },
]

const headerData = {
  siteName: 'Jack-fi', homeUrl: '#home', logoUrl: logo,
  utilityItems: [
    { label: 'Login', url: '#login', icon: 'login' },
    { label: 'Logout', url: '#logout', icon: 'logout' },
    { label: 'Showroom', url: '#showroom', icon: 'showroom' },
    { label: 'Contact', url: '#contact', icon: 'contact' },
    { label: 'Cum cumpăr', url: '#cum-cumpar', icon: 'how-to-buy' },
  ],
  searchAction: '#search', cart: { url: '#cart', count: 2, total: '196999 lei' }, menuItems,
}

const footerData = {
  showFooter: true,
  footerMainHtml: '',
  copyrightHtml: '<p>© Jack-fi · Component preview</p>',
}

const products = ['Martin Logan Neolith', 'Martin Logan Expression ESL 13A', 'Martin Logan Impression ESL 11A']
const testGallery = {
  title: 'Test product gallery',
  images: testImageUrls.map((src) => ({ src, alt: 'Test product image' })),
}

export default function App() {
  return (
    <div className="jackfi-preview">
      <div id="header"><Header data={headerData} /></div>
      <h2 className="sommerce-phone-banner"><b><span>☎ Telefon: <a href="tel:0724065445">0724.065.445</a></span></b></h2>
      <main className="preview-content" id="home">
        <p className="preview-kicker">Component development preview</p>
        <h1>„Pe lângă electrostaticele Martin Logan, celelalte boxe sunt doar boxe”!</h1>
        <div className="preview-products">
          {products.map((product, index) => (
            <ProductCard key={product} data={{ title: product, price: index === 0 ? '758999 lei' : index === 1 ? '131999 lei' : '65000 lei', url: '#' }} />
          ))}
        </div>
        <section className="preview-gallery-test">
          <h2>React gallery test</h2>
          <ProductGallery data={testGallery} />
        </section>
      </main>
      <Footer data={footerData} />
    </div>
  )
}
