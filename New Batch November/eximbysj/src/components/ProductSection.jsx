/* ========================================
   Product Section Component
   ======================================== */

import { useState, useMemo } from 'react';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import { publishedProducts, getProductBySlug } from '../data/products';
import { categories } from '../data/categories';
import ProductCard from './ProductCard';
import ProductDetailsModal from './ProductDetailsModal';

const ProductSection = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    return publishedProducts.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.shortDescription.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.subcategory.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === 'all' ||
        product.category.toLowerCase() === selectedCategory.toLowerCase();

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const handleViewDetails = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleRequestQuote = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
    setTimeout(() => {
      const quoteSection = document.getElementById('quotation');
      if (quoteSection) {
        quoteSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 300);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  return (
    <section id="products" className="products section-padding" aria-labelledby="products-heading">
      <div className="container">
        <div className="products-header">
          <h2 id="products-heading">Our Products</h2>
          <p>
            Discover quality Indian products across multiple industries, sourced to meet the
            requirements of domestic and international buyers.
          </p>
        </div>

        <div className="products-tools">
          <div className="product-search">
            <Search size={18} className="product-search-icon" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search products"
            />
          </div>

          <div className="product-filters">
            <button
              className={`filter-btn ${selectedCategory === 'all' ? 'active all' : ''}`}
              onClick={() => setSelectedCategory('all')}
            >
              <SlidersHorizontal size={16} /> All Products
            </button>
            {categories
              .filter((c) => c.id !== 'all')
              .map((cat) => {
                const hasProducts = publishedProducts.some(
                  (p) => p.category.toLowerCase() === cat.id
                );
                if (!hasProducts) return null;
                return (
                  <button
                    key={cat.id}
                    className={`filter-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat.id)}
                  >
                    <Filter size={16} /> {cat.name}
                  </button>
                );
              })}
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="products-empty">
            <h3>No products found</h3>
            <p>Try adjusting your search or filter criteria.</p>
          </div>
        ) : (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={handleViewDetails}
                onRequestQuote={handleRequestQuote}
              />
            ))}
          </div>
        )}

        <ProductDetailsModal
          product={selectedProduct}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      </div>
    </section>
  );
};

export default ProductSection;