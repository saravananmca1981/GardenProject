import React from 'react';
import { Star, ShoppingBag, Eye, Heart } from 'lucide-react';

export default function PlantCard({ 
  plant, 
  addToCart, 
  wishlist, 
  toggleWishlist, 
  setSelectedPlant, 
  addToGarden 
}) {
  const isWishlisted = wishlist.includes(plant.id);
  
  // Choose category badge class
  const getCategoryClass = (category) => {
    switch (category.toLowerCase()) {
      case 'indoor': return 'badge-indoor';
      case 'outdoor': return 'badge-outdoor';
      case 'succulents': return 'badge-succulents';
      case 'rare': return 'badge-rare';
      default: return 'badge-indoor';
    }
  };

  return (
    <article className="plant-card animate-fade-in" id={`plant-card-${plant.id}`}>
      {/* Image & Badge Overlay */}
      <div className="card-img-wrapper">
        {/* Category Badge */}
        <span className={`badge card-badge ${getCategoryClass(plant.category)}`}>
          {plant.category}
        </span>
        
        {/* Wishlist Button */}
        <button 
          className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(plant.id);
          }}
          title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
        >
          <Heart size={18} fill={isWishlisted ? 'var(--error)' : 'none'} />
        </button>

        <img 
          className="card-img" 
          src={plant.image} 
          alt={plant.name} 
          loading="lazy"
        />

        {/* Quick View Overlay */}
        <div className="quick-view-overlay">
          <button 
            className="btn btn-primary" 
            style={{ padding: '8px 16px', fontSize: '0.85rem' }}
            onClick={() => setSelectedPlant(plant)}
          >
            <Eye size={16} /> Quick View
          </button>
        </div>
      </div>

      {/* Info Content */}
      <div className="card-info">
        <span className="card-category">
          {plant.difficulty} • {plant.sunlight}
        </span>
        
        <h3 className="card-name">{plant.name}</h3>
        <p className="card-botanical">{plant.botanicalName}</p>
        
        {/* Rating */}
        <div className="card-rating">
          <Star size={14} fill="currentColor" />
          <span>{plant.rating.toFixed(1)}</span>
          <span style={{ color: 'var(--text-light)', fontSize: '0.8rem' }}>
            ({plant.reviewsCount})
          </span>
        </div>

        {/* Card Footer: Price & Cart */}
        <div className="card-footer">
          <span className="card-price">${plant.price.toFixed(2)}</span>
          <div style={{ display: 'flex', gap: '8px' }}>
            {/* Quick Plant in Garden */}
            <button 
              className="btn btn-secondary"
              style={{ padding: '8px', borderRadius: 'var(--radius-full)', width: '40px', height: '40px' }}
              title="Add to Virtual Garden"
              onClick={() => addToGarden(plant)}
            >
              🌱
            </button>
            <button 
              className="add-cart-btn"
              onClick={() => addToCart(plant, 1)}
              title="Add to Cart"
            >
              <ShoppingBag size={18} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
