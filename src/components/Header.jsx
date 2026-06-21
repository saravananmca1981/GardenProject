import React from 'react';
import { ShoppingBag, Heart, Sprout, Leaf } from 'lucide-react';

export default function Header({ activeTab, setActiveTab, cartCount, wishlistCount, gardenCount, setIsCartOpen }) {
  return (
    <header className="header-wrapper">
      <div className="container header-container">
        {/* Logo */}
        <a href="#" className="logo" onClick={(e) => { e.preventDefault(); setActiveTab('shop'); }}>
          <Leaf className="animate-float" style={{ color: 'var(--accent)' }} size={28} />
          <span>Sprout</span> & Soil
        </a>

        {/* Navigation */}
        <nav>
          <ul className="nav-links">
            <li>
              <button 
                className={`nav-link ${activeTab === 'shop' ? 'active' : ''}`}
                onClick={() => setActiveTab('shop')}
              >
                Shop Plants
              </button>
            </li>
            <li>
              <button 
                className={`nav-link ${activeTab === 'quiz' ? 'active' : ''}`}
                onClick={() => setActiveTab('quiz')}
              >
                Plant Finder Quiz
              </button>
            </li>
            <li>
              <button 
                className={`nav-link ${activeTab === 'garden' ? 'active' : ''}`}
                onClick={() => setActiveTab('garden')}
              >
                Virtual Garden
                {gardenCount > 0 && (
                  <span style={{ 
                    marginLeft: '6px', 
                    backgroundColor: 'var(--gold)', 
                    color: 'var(--white)',
                    fontSize: '0.75rem',
                    padding: '1px 6px',
                    borderRadius: 'var(--radius-full)'
                  }}>
                    {gardenCount}
                  </span>
                )}
              </button>
            </li>
          </ul>
        </nav>

        {/* Header Actions */}
        <div className="header-actions">
          {/* Wishlist Button (Mock) */}
          <button 
            className="icon-btn" 
            title="Wishlist"
            onClick={() => setActiveTab('shop')} // Wishlist toggles filter in shop
          >
            <Heart size={20} />
            {wishlistCount > 0 && <span className="cart-count">{wishlistCount}</span>}
          </button>

          {/* Virtual Garden shortcut */}
          <button 
            className="icon-btn" 
            title="My Virtual Garden"
            onClick={() => setActiveTab('garden')}
          >
            <Sprout size={20} />
          </button>

          {/* Shopping Cart Button */}
          <button 
            className="icon-btn" 
            title="Shopping Cart"
            onClick={() => setIsCartOpen(true)}
            id="cart-trigger-btn"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}
