import React from 'react';
import ProductCard from './ProductCard';
import './ProductsGrid.css';

// Import images
import watchImg from '../assets/watch.png';
import speakerImg from '../assets/speaker.png';
import headphoneImg from '../assets/hero-headphone.png';

const products = [
  {
    id: 1,
    name: 'Zenith X-1 Wireless',
    description: 'Ultra-low latency audio with hybrid active noise cancellation.',
    price: 299,
    image: headphoneImg
  },
  {
    id: 2,
    name: 'Zenith Watch Pro',
    description: 'Futuristic smartwatch with advanced health monitoring and OLED display.',
    price: 399,
    image: watchImg
  },
  {
    id: 3,
    name: 'Zenith Orb Speaker',
    description: '360-degree immersive sound with synchronized atmospheric lighting.',
    price: 199,
    image: speakerImg
  },
  {
    id: 4,
    name: 'Zenith Pods Nano',
    description: 'Incredibly small, surprisingly powerful wireless earbuds.',
    price: 149,
    image: headphoneImg // Reusing for now
  }
];

const ProductsGrid = ({ onAddToCart }) => {
  return (
    <section className="products-section" id="products">
      <div className="container">
        <div className="section-header fade-in">
          <h2 className="section-title">Featured <span>Innovations</span></h2>
          <p className="section-subtitle">Explore our latest breakthrough in personal technology.</p>
        </div>
        <div className="products-grid">
          {products.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAddToCart={onAddToCart} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsGrid;
