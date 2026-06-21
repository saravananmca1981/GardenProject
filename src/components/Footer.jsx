import React, { useState } from 'react';
import { Leaf, Send } from 'lucide-react';

export default function Footer({ setActiveTab }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Info */}
          <div className="footer-col">
            <a href="#" className="logo footer-logo" onClick={(e) => { e.preventDefault(); setActiveTab('shop'); }} style={{ color: 'var(--white)' }}>
              <Leaf size={24} style={{ color: 'var(--accent-light)' }} />
              Sprout & Soil
            </a>
            <p>
              Elevating indoor spaces and gardens with premium, greenhouse-grown botanicals since 2026. Hand-delivered with love and expert care.
            </p>
            <div className="social-icons">
              <a href="#" className="social-btn" aria-label="Instagram">
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="#" className="social-btn" aria-label="Facebook">
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0 -5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a href="#" className="social-btn" aria-label="Pinterest" style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>P</a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="footer-col">
            <h3>Explore</h3>
            <ul className="footer-links">
              <li><a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('shop'); }}>Shop All Plants</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('quiz'); }}>Plant Finder Quiz</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('garden'); }}>Virtual Garden Dashboard</a></li>
            </ul>
          </div>

          {/* Plant Resources */}
          <div className="footer-col">
            <h3>Care Guides</h3>
            <ul className="footer-links">
              <li><a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('shop'); }}>Low Light Plants</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('shop'); }}>Pet-Friendly Selection</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('garden'); }}>Watering Schedules</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-col">
            <h3>Join Our Club</h3>
            <p>Subscribe to receive weekly plant care tips, rare drops notifications, and 10% off your first purchase.</p>
            {subscribed ? (
              <p style={{ color: 'var(--accent-light)', fontWeight: '600' }}>✓ Thanks for subscribing!</p>
            ) : (
              <form onSubmit={handleSubscribe} className="newsletter-form">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="btn btn-accent" style={{ padding: '12px' }} aria-label="Send">
                  <Send size={18} />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Sprout & Soil. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '24px' }}>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy Policy</a>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
