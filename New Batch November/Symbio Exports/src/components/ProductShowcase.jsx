import { useState } from "react";
import ProductCard from "./ProductCard";
import ProductDetailsModal from "./ProductDetailsModal";
import { products } from "../data/products";
import "../styles/products.css";

const ProductShowcase = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <section className="products" id="products">
      <div className="container">
        <div className="section-header">
          <span className="kicker">Our Products</span>
          <h2>Our Premium Dehydrated Product Range</h2>
          <p>
            Quality Dehydrated Onion and Garlic Products for Global Buyers.
          </p>
        </div>
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onViewDetails={setSelectedProduct}
            />
          ))}
        </div>
      </div>
      {selectedProduct && (
        <ProductDetailsModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
    </section>
  );
};

export default ProductShowcase;

