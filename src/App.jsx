import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductsGrid from './components/ProductsGrid';
import CartDrawer from './components/CartDrawer';
import './App.css';

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product) => {
    setCart([...cart, product]);
    setIsCartOpen(true); // Open cart when item is added
  };

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  return (
    <div className="app">
      <Navbar cartCount={cart.length} onCartClick={() => setIsCartOpen(true)} />
      <main>
        <Hero />
        <ProductsGrid onAddToCart={addToCart} />
      </main>
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cartItems={cart}
        onRemove={removeFromCart}
      />
      <footer className="footer">
        <div className="container">
          <p>&copy; 2026 ZENITH TECH. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
