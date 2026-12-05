import bathTowel from '../assets/Bath Towel.jpeg';
import bathTowelsColors from '../assets/Bath Towels in different colors.jpeg';
import bathSheet from '../assets/Bath Sheet.jpeg';
import bathMat from '../assets/Bath mat.jpeg';
import faceTowel from '../assets/Face Towel.jpeg';
import handTowels from '../assets/Hand Towels.jpeg';
import bathTowelsColors2 from '../assets/Bath Towels in different colors 2.jpeg';
import { useLanguage } from '../context/LanguageContext';
import '../styles/products.css';

const productImages = [
  { image: bathTowel, fallback: bathTowelsColors },
  { image: bathSheet, fallback: bathTowel },
  { image: bathMat, fallback: bathTowel },
  { image: faceTowel, fallback: handTowels },
  { image: handTowels, fallback: faceTowel },
  { image: bathTowelsColors2, fallback: bathTowel },
];

const Products = () => {
  const { t } = useLanguage();
  const products = t('products.items');

  const handleEnquire = () => {
    const element = document.querySelector('#inquiry');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      // Preselect product in form after scroll
      setTimeout(() => {
        const productSelect = document.querySelector('#productInterest');
        if (productSelect) {
          productSelect.value = 'Terry Towels';
        }
      }, 500);
    }
  };

  return (
    <section id="products" className="products section">
      <div className="container">
        <div className="section-header">
          <h2>{t('products.sectionTitle')}</h2>
          <p>{t('products.sectionSubtitle')}</p>
        </div>
        <div className="products-grid">
          {products.map((product, index) => (
            <div key={product.name} className="product-card">
              <div className="product-image-container">
                <img
                  src={productImages[index].image}
                  alt={`${product.name} - ${t('products.altSuffix')}`}
                  className="product-image"
                  loading="lazy"
                  onError={(e) => {
                    e.target.src = productImages[index].fallback;
                  }}
                />
              </div>
              <div className="product-content">
                <h3>{product.name}</h3>
                <span className="product-size">{product.size}</span>
                <p className="product-description">
                  {t('products.description')}
                </p>
                <div className="product-details">
                  <h4>{t('products.specifications')}</h4>
                  <ul>
                    <li>{t('products.sizeLabel')} {product.size}</li>
                    <li>{t('products.materialLabel')}</li>
                    <li>{t('products.gsmLabel')}</li>
                    <li>{t('products.customizable')}</li>
                  </ul>
                </div>
                <button
                  className="product-btn"
                  onClick={handleEnquire}
                >
                  {t('products.enquireAbout', { name: product.name })}
                </button>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '2.5rem', padding: '2rem', backgroundColor: 'var(--soft-ivory)', borderRadius: '12px' }}>
          <h3 style={{ marginBottom: '0.75rem', color: 'var(--deep-navy)' }}>{t('products.customizationTitle')}</h3>
          <p style={{ color: 'var(--text-light)', marginBottom: '1rem' }}>
            {t('products.customizationLine1')}
          </p>
          <p style={{ color: 'var(--text-light)', marginBottom: '1rem' }}>
            {t('products.customizationLine2')}
          </p>
          <button
            className="btn btn-primary"
            onClick={handleEnquire}
          >
            {t('products.requestQuoteAll')}
          </button>
        </div>
      </div>
    </section>
  );
};

export default Products;
