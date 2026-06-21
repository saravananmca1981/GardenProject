import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, Heart, AlertCircle } from 'lucide-react';
import PlantCard from './PlantCard';
import { plants } from '../data/plants';

export default function ProductSection({ 
  addToCart, 
  wishlist, 
  toggleWishlist, 
  setSelectedPlant, 
  addToGarden 
}) {
  // Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedDifficulties, setSelectedDifficulties] = useState([]);
  const [maxPrice, setMaxPrice] = useState(150);
  const [petFriendlyOnly, setPetFriendlyOnly] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  const [showOnlyWishlist, setShowOnlyWishlist] = useState(false);

  // Category Toggle
  const handleCategoryChange = (category) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category) 
        : [...prev, category]
    );
  };

  // Difficulty Toggle
  const handleDifficultyChange = (diff) => {
    setSelectedDifficulties(prev => 
      prev.includes(diff) 
        ? prev.filter(d => d !== diff) 
        : [...prev, diff]
    );
  };

  // Reset all filters
  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategories([]);
    setSelectedDifficulties([]);
    setMaxPrice(150);
    setPetFriendlyOnly(false);
    setSortBy('featured');
    setShowOnlyWishlist(false);
  };

  // Filter & Sort Logic
  const filteredPlants = useMemo(() => {
    return plants
      .filter(plant => {
        // Search Filter
        const matchesSearch = plant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              plant.botanicalName.toLowerCase().includes(searchQuery.toLowerCase());
        
        // Category Filter
        const matchesCategory = selectedCategories.length === 0 || 
                                selectedCategories.includes(plant.category);
        
        // Difficulty Filter
        const matchesDifficulty = selectedDifficulties.length === 0 || 
                                  selectedDifficulties.includes(plant.difficulty);
        
        // Price Filter
        const matchesPrice = plant.price <= maxPrice;
        
        // Pet Friendly Filter
        const matchesPet = !petFriendlyOnly || plant.petFriendly;

        // Wishlist Only Filter
        const matchesWishlist = !showOnlyWishlist || wishlist.includes(plant.id);

        return matchesSearch && matchesCategory && matchesDifficulty && matchesPrice && matchesPet && matchesWishlist;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        // Default 'featured': Sort by rating count (popularity)
        return b.reviewsCount - a.reviewsCount;
      });
  }, [searchQuery, selectedCategories, selectedDifficulties, maxPrice, petFriendlyOnly, sortBy, showOnlyWishlist, wishlist]);

  return (
    <section className="shop-section container">
      <div className="section-header">
        <h2>Explore Our Plant Collection</h2>
        <p>Transform your living space with our premium selection of fresh house plants, hand-cultivated and delivered straight to your door.</p>
      </div>

      <div className="shop-grid">
        {/* Sidebar Filters */}
        <aside className="filters-sidebar" aria-label="Filters Sidebar">
          {/* Header */}
          <div className="filter-section" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="filter-title" style={{ margin: 0 }}>
              <SlidersHorizontal size={18} style={{ marginRight: '8px' }} /> Filters
            </span>
            <button className="btn-text" style={{ fontSize: '0.85rem', padding: 0 }} onClick={resetFilters}>
              Reset All
            </button>
          </div>

          {/* Search */}
          <div className="filter-section">
            <h3 className="filter-title">Search</h3>
            <div className="search-wrapper">
              <Search className="search-icon" size={18} />
              <input 
                type="text" 
                placeholder="Search plants..." 
                className="input-field search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Wishlist toggle */}
          {wishlist.length > 0 && (
            <div className="filter-section">
              <label className="checkbox-label" style={{ fontWeight: '600', color: 'var(--primary)' }}>
                <input 
                  type="checkbox" 
                  checked={showOnlyWishlist}
                  onChange={(e) => setShowOnlyWishlist(e.target.checked)}
                />
                <Heart size={16} fill={showOnlyWishlist ? 'var(--error)' : 'none'} style={{ color: 'var(--error)' }} />
                My Wishlist ({wishlist.length})
              </label>
            </div>
          )}

          {/* Categories */}
          <div className="filter-section">
            <h3 className="filter-title">Categories</h3>
            <div className="checkbox-group">
              {['Indoor', 'Outdoor', 'Succulents', 'Rare'].map(cat => (
                <label key={cat} className="checkbox-label">
                  <input 
                    type="checkbox" 
                    checked={selectedCategories.includes(cat)}
                    onChange={() => handleCategoryChange(cat)}
                  />
                  {cat}
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="filter-section">
            <h3 className="filter-title">Max Price</h3>
            <div className="price-slider-container">
              <input 
                type="range" 
                min="10" 
                max="150" 
                step="5"
                className="price-slider"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
              />
              <div className="price-labels">
                <span>$10</span>
                <span style={{ fontWeight: '700', color: 'var(--accent)' }}>${maxPrice}</span>
                <span>$150+</span>
              </div>
            </div>
          </div>

          {/* Difficulty */}
          <div className="filter-section">
            <h3 className="filter-title">Care Difficulty</h3>
            <div className="checkbox-group">
              {['Easy', 'Medium', 'Hard'].map(diff => (
                <label key={diff} className="checkbox-label">
                  <input 
                    type="checkbox" 
                    checked={selectedDifficulties.includes(diff)}
                    onChange={() => handleDifficultyChange(diff)}
                  />
                  {diff}
                </label>
              ))}
            </div>
          </div>

          {/* Pet Friendly */}
          <div className="filter-section">
            <label className="checkbox-label" style={{ fontWeight: '500' }}>
              <input 
                type="checkbox" 
                checked={petFriendlyOnly}
                onChange={(e) => setPetFriendlyOnly(e.target.checked)}
              />
              🐶 Pet-Friendly Only
            </label>
          </div>
        </aside>

        {/* Catalog Main View */}
        <main>
          {/* Top Bar (Count & Sort) */}
          <div className="catalog-header">
            <div className="catalog-info">
              Showing <span>{filteredPlants.length}</span> plants
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Sort by:</span>
              <select 
                className="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Popularity</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {/* Plant Grid */}
          {filteredPlants.length > 0 ? (
            <div className="products-grid">
              {filteredPlants.map(plant => (
                <PlantCard 
                  key={plant.id} 
                  plant={plant} 
                  addToCart={addToCart}
                  wishlist={wishlist}
                  toggleWishlist={toggleWishlist}
                  setSelectedPlant={setSelectedPlant}
                  addToGarden={addToGarden}
                />
              ))}
            </div>
          ) : (
            <div className="empty-catalog animate-fade-in">
              <AlertCircle size={48} style={{ color: 'var(--sage)', marginBottom: '16px' }} />
              <h3>No Plants Match Your Filters</h3>
              <p style={{ marginTop: '8px', marginBottom: '24px' }}>Try widening your search terms or clearing some filters.</p>
              <button className="btn btn-secondary" onClick={resetFilters}>
                Clear All Filters
              </button>
            </div>
          )}
        </main>
      </div>
    </section>
  );
}
