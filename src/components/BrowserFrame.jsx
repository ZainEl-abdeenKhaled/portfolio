export default function BrowserFrame({ image, url, priority = false, className = '' }) {
  return (
    <figure className={`frame ${className}`.trim()}>
      <div className="frame__bar" aria-hidden="true">
        <span className="frame__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="frame__url">{url}</span>
      </div>
      <div className="frame__media">
        <picture>
          <source srcSet={image.webp} type="image/webp" />
          <img
            src={image.jpg}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            fetchPriority={priority ? 'high' : 'auto'}
          />
        </picture>
      </div>
    </figure>
  )
}
