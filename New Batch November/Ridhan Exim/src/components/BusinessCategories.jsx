import { ArrowRight } from 'lucide-react';
import { COMPANY } from '../data/site';
import '../styles/categories.css';

const CATEGORIES = [
  {
    id: 1,
    title: 'Agricultural Exports',
    desc: 'Premium-quality Indian agricultural products supplied to international markets.',
    image: 'https://images.unsplash.com/photo-1623523014641-4c9d99794c3a?q=80&w=800&auto=format&fit=crop',
    link: '#agricultural-products',
  },
  {
    id: 2,
    title: 'Non-Agricultural Exports',
    desc: 'Garments, children’s clothing, toys, lifestyle products, and customized sourcing.',
    image: 'https://images.unsplash.com/photo-1523381294811-90aa1424885c?q=80&w=800&auto=format&fit=crop',
    link: '#non-agricultural-products',
  },
  {
    id: 3,
    title: 'Professional Services',
    desc: 'Vastu Consultancy, Mid-Brain Activation Sessions, and Quantum Speed Reading.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop',
    link: '#services',
  },
];

const BusinessCategories = () => {
  return (
    <section id="categories" className="section section-alt reveal">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Our Business Categories</span>
          <h2>Explore Our Trading Categories</h2>
          <p>From Indian farms to global markets — discover our diverse export portfolio.</p>
        </div>

        <div className="categories-grid">
          {CATEGORIES.map((cat) => (
            <div key={cat.id} className="category-card reveal">
              <div className="category-image">
                <img src={cat.image} alt={cat.title} loading="lazy" />
                <div className="category-overlay" />
              </div>
              <div className="category-body">
                <h3>{cat.title}</h3>
                <p>{cat.desc}</p>
                <a href={cat.link} className="category-link" onClick={(e) => { e.preventDefault(); document.querySelector(cat.link)?.scrollIntoView({ behavior: 'smooth' }); }}>
                  Explore More <ArrowRight size={18} />
                  <span>→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BusinessCategories;
