import React, { useState } from 'react';
import { X, Droplet, Sun, ShieldAlert, ShieldCheck, ShoppingBag, Plus, Minus, Sprout } from 'lucide-react';

export default function PlantDetailModal({ plant, onClose, addToCart, addToGarden }) {
  const [quantity, setQuantity] = useState(1);

  if (!plant) return null;

  const incrementQty = () => setQuantity(prev => prev + 1);
  const decrementQty = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  const handleAddToCart = () => {
    addToCart(plant, quantity);
    onClose();
  };

  const handleAddToGarden = () => {
    addToGarden(plant);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose} aria-modal="true" role="dialog">
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        <div className="detail-grid">
          {/* Gallery / Image Side */}
          <div className="detail-gallery">
            <img src={plant.image} alt={plant.name} />
          </div>

          {/* Info Side */}
          <div className="detail-info">
            <div className="detail-header">
              <span className="badge badge-indoor" style={{ marginBottom: '8px' }}>
                {plant.category}
              </span>
              <h2 className="detail-name">{plant.name}</h2>
              <p className="card-botanical" style={{ fontSize: '1rem', marginTop: '4px' }}>
                {plant.botanicalName}
              </p>
              <div className="detail-price">${plant.price.toFixed(2)}</div>
            </div>

            {/* Description */}
            <p className="detail-desc">{plant.description}</p>

            {/* Care Widgets Grid */}
            <div className="detail-care-grid">
              {/* Sunlight */}
              <div className="care-widget">
                <Sun size={20} className="icon" />
                <h4>Sunlight</h4>
                <p>{plant.sunlight}</p>
              </div>

              {/* Water */}
              <div className="care-widget">
                <Droplet size={20} className="icon" style={{ color: '#3b82f6' }} />
                <h4>Watering</h4>
                <p>Every {plant.wateringIntervalDays} days</p>
              </div>

              {/* Safety */}
              <div className="care-widget">
                {plant.petFriendly ? (
                  <>
                    <ShieldCheck size={20} className="icon" style={{ color: 'var(--success)' }} />
                    <h4>Pet Safe</h4>
                    <p>Non-Toxic</p>
                  </>
                ) : (
                  <>
                    <ShieldAlert size={20} className="icon" style={{ color: 'var(--error)' }} />
                    <h4>Toxicity</h4>
                    <p>Toxic to Pets</p>
                  </>
                )}
              </div>
            </div>

            {/* Key Benefits */}
            <div className="benefits-box">
              <h4>Key Benefits</h4>
              <ul>
                {plant.benefits.map((benefit, index) => (
                  <li key={index}>{benefit}</li>
                ))}
              </ul>
            </div>

            {/* Add to Cart Actions */}
            <div className="purchase-row">
              <div className="qty-selector">
                <button className="qty-btn" onClick={decrementQty} aria-label="Decrease quantity">
                  <Minus size={16} />
                </button>
                <span className="qty-number" aria-label="Selected quantity">{quantity}</span>
                <button className="qty-btn" onClick={incrementQty} aria-label="Increase quantity">
                  <Plus size={16} />
                </button>
              </div>

              <button 
                className="btn btn-primary" 
                style={{ flexGrow: 1 }}
                onClick={handleAddToCart}
              >
                <ShoppingBag size={18} /> Add to Cart - ${(plant.price * quantity).toFixed(2)}
              </button>

              <button 
                className="btn btn-secondary"
                style={{ padding: '12px', width: '48px', height: '48px', borderRadius: '50%' }}
                title="Plant in Virtual Garden"
                onClick={handleAddToGarden}
              >
                <Sprout size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
