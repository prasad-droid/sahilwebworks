export default function ProductCard({ product }) {
  const whatsappHref = `https://wa.me/919307047921?text=${encodeURIComponent(
    product.whatsappMessage(product.name)
  )}`;

  return (
    <article className="product-card">
      <div className="product-card__media">
        <span className="product-card__badge">{product.tagline}</span>
        <img
          className="product-card__image"
          src={product.image}
          alt={product.imageAlt}
        />
      </div>
      <div className="product-card__body">
        <h3>{product.name}</h3>
        <p className="product-card__tagline">{product.tagline}</p>
        <p className="product-card__desc">{product.description}</p>
        <ul className="product-card__highlights">
          {product.highlights.map((highlight) => (
            <li key={highlight}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                aria-hidden="true"
              >
                <path d="M20 6L9 17l-5-5" />
              </svg>
              {highlight}
            </li>
          ))}
        </ul>
        <div className="product-card__footer">
          <a
            href={whatsappHref}
            className="btn btn--whatsapp"
            target="_blank"
            rel="noopener noreferrer"
          >
            Enquire About This Product
          </a>
        </div>
      </div>
    </article>
  );
}
