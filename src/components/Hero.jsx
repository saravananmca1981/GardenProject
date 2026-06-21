import React from 'react';
import { ArrowRight, Sparkles, Sprout } from 'lucide-react';

export default function Hero({ setActiveTab }) {
  return (
    <section className="hero">
      <div className="container hero-grid">
        {/* Content Side */}
        <div className="hero-content">
          <span className="hero-tagline">
            <Sparkles size={16} style={{ color: 'var(--gold)', marginRight: '6px', verticalAlign: 'middle' }} />
            Est. 2026 • Premium Botanicals
          </span>
          <h1 className="hero-title">
            Bring the Serenity of <span className="serif-title" style={{ color: 'var(--accent)' }}>Nature</span> into Your Space
          </h1>
          <p className="hero-description">
            Discover a curated collection of healthy, greenhouse-grown plants, rare foliage, and custom care accessories. Our plants are hand-picked and shipped direct to your doorstep with a 30-day health guarantee.
          </p>

          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => setActiveTab('shop')}>
              Explore Shop <ArrowRight size={18} />
            </button>
            <button className="btn btn-secondary" onClick={() => setActiveTab('quiz')}>
              Find Your Match <Sprout size={18} />
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <h3>50+</h3>
              <p>Plant Species</p>
            </div>
            <div className="stat-item">
              <h3>100%</h3>
              <p>Organic Care</p>
            </div>
            <div className="stat-item">
              <h3>15k+</h3>
              <p>Happy Gardeners</p>
            </div>
          </div>
        </div>

        {/* Image Side */}
        <div className="hero-image-wrapper">
          <div className="hero-image-bg"></div>
          <img 
            className="hero-img" 
            src="https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&q=80&w=800" 
            alt="Beautiful monstera leaf house plants in a light room" 
          />
        </div>
      </div>
    </section>
  );
}
