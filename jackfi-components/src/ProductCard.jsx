import './ProductCard.css'

function formatPriceHtml(value) {
  const withoutLabels = value
    .replace(/pre(?:ț|t)ul\s+ini(?:ț|t)ial\s+a\s+fost\s*:?/gi, '')
    .replace(/pre(?:ț|t)ul\s+curent\s+este\s*:?/gi, '')
  const withoutLabelledRange = withoutLabels.replace(/\s*interval\s+de\s+pre(?:ț|t)uri\s*:\s*[\d.,]+\s*lei\s*p(?:â|a)na\s+la\s*[\d.,]+\s*lei/gi, '')
  const withoutRange = withoutLabelledRange.replace(/(\d{4,}(?:[.,]\d+)?)\s*(?:lei\s*)?[-–—]\s*\d{4,}(?:[.,]\d+)?(\s*lei)?/gi, '$1$2')
  return withoutRange.replace(/\b\d{4,}(?:[.,]\d+)?\b/g, (number) => {
    const normalized = /^\d{1,3}(?:\.\d{3})+$/.test(number) ? number.replace(/\./g, '') : number.replace(',', '.')
    const parsed = Number(normalized)
    return Number.isFinite(parsed) ? parsed.toLocaleString('ro-RO') : number
  })
}

function decodePriceText(value) {
  const element = document.createElement('textarea')
  element.innerHTML = value
  return element.value
}

function cleanPriceText(value) {
  const plain = value.replace(/<[^>]+>/g, ' ')
  const withoutRange = plain.replace(/.*?interval\s+de\s+pre(?:ț|t)uri.*?:\s*[\d.,]+\s*lei\s*p(?:â|a)na\s+la\s*[\d.,]+\s*lei.*/i, '')
  return decodePriceText(formatPriceHtml(withoutRange).replace(/\s+/g, ' ').trim())
}

function renderPrice(value) {
  const markup = formatPriceHtml(value)
  const original = markup.match(/<del[^>]*>([\s\S]*?)<\/del>/i)
  const reduced = markup.match(/<ins[^>]*>([\s\S]*?)<\/ins>/i)

  if (original || reduced) {
    return <>
      {original && <del>{cleanPriceText(original[1])}</del>}
      {reduced && <ins>{cleanPriceText(reduced[1])}</ins>}
    </>
  }

  const plainMarkup = markup.replace(/<[^>]+>/g, ' ')
  if (/interval\s+de\s+pre(?:ț|t)uri|p(?:â|a)na\s+la/i.test(plainMarkup)) {
    const firstPrice = plainMarkup.match(/\d{1,3}(?:[.\s]\d{3})*(?:[.,]\d+)?/)
    if (firstPrice) return `${firstPrice[0]} lei`
  }
  return cleanPriceText(markup)
}

export default function ProductCard({ data = {} }) {
  const {
    image = '',
    imageAlt = '',
    images = [],
    gallery = [],
    title = '',
    price = '',
    priceHtml = '',
    rating = 0,
    ratingCount = 0,
    ratingHtml = '',
    url = '#',
    detailsUrl = url,
    optionsUrl = url,
    optionsLabel = 'Opțiuni',
  } = data
  const imageItems = Array.isArray(images) && images.length ? images : Array.isArray(gallery) && gallery.length ? gallery : image ? [image] : []
  const galleryItems = imageItems
    .map((item) => typeof item === 'string' ? { src: item } : item)
    .filter((item) => item?.src || item?.url || item?.image)
  const firstImage = galleryItems[0]
  const firstImageSrc = firstImage?.src || firstImage?.url || firstImage?.image
  const firstImageAlt = firstImage?.alt || imageAlt || title

  return (
    <article className={`jackfi-product-card${ratingCount > 0 || rating > 0 || ratingHtml ? ' has-reviews' : ''}`}>
      {galleryItems.length > 0 && <a className="jackfi-product-card__image-link" href={url}>
        <img className="jackfi-product-card__image" src={firstImageSrc} alt={firstImageAlt} />
      </a>}
      <h2 className="jackfi-product-card__title"><a href={url}>{title}</a></h2>
      {(priceHtml || price) && (
        <div className="jackfi-product-card__price">
          {priceHtml ? <span>{renderPrice(priceHtml)}</span> : price}
        </div>
      )}
      {(ratingHtml || ratingCount > 0 || rating > 0) && (
        <div className="jackfi-product-card__rating" aria-label={`${rating || 5} out of 5 stars`}>
          {ratingHtml ? <span dangerouslySetInnerHTML={{ __html: ratingHtml }} /> : '★★★★★'}
          {ratingCount > 0 && <span className="jackfi-product-card__review-count">({ratingCount})</span>}
        </div>
      )}
      <div className="jackfi-product-card__actions">
        <a className="jackfi-product-card__details" href={detailsUrl}>DETALII</a>
        <a className="jackfi-product-card__options" href={optionsUrl}>{optionsLabel}</a>
      </div>
    </article>
  )
}
