import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductSection from './components/ProductSection';
import PlantQuiz from './components/PlantQuiz';
import VirtualGarden from './components/VirtualGarden';
import CartDrawer from './components/CartDrawer';
import PlantDetailModal from './components/PlantDetailModal';
import Footer from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState('shop'); // 'shop', 'quiz', 'garden'
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [garden, setGarden] = useState([
    // Start with two default plants to make the garden dashboard feel alive instantly
    {
      instanceId: 101,
      plantId: 1,
      name: "Monstera Deliciosa",
      botanicalName: "Monstera deliciosa",
      image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=800",
      moisture: 75,
      growth: 45,
      health: 90,
      wateringIntervalDays: 7,
      lastWatered: "10:30 AM"
    },
    {
      instanceId: 102,
      plantId: 3,
      name: "Spider Plant",
      botanicalName: "Chlorophytum comosum",
      image: "https://images.unsplash.com/photo-1572621424102-498b84931a72?auto=format&fit=crop&q=80&w=800",
      moisture: 20,
      growth: 15,
      health: 80,
      wateringIntervalDays: 6,
      lastWatered: "Yesterday"
    }
  ]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedPlant, setSelectedPlant] = useState(null);
  
  // Notification Alert banner state
  const [alertMessage, setAlertMessage] = useState(null);

  const triggerAlert = (message) => {
    setAlertMessage(message);
    setTimeout(() => setAlertMessage(null), 3500);
  };

  // --- Cart Handlers ---
  const addToCart = (plant, qty = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === plant.id);
      if (existing) {
        return prev.map(item => 
          item.id === plant.id 
            ? { ...item, quantity: item.quantity + qty } 
            : item
        );
      }
      return [...prev, {
        id: plant.id,
        name: plant.name,
        price: plant.price,
        image: plant.image,
        quantity: qty
      }];
    });
    triggerAlert(`✓ Added ${qty}x ${plant.name} to your basket!`);
  };

  const updateQuantity = (itemId, nextQty) => {
    setCart(prev => prev.map(item => 
      item.id === itemId 
        ? { ...item, quantity: nextQty } 
        : item
    ));
  };

  const removeFromCart = (itemId) => {
    setCart(prev => prev.filter(item => item.id !== itemId));
  };

  const clearCart = () => {
    setCart([]);
  };

  // --- Wishlist Handlers ---
  const toggleWishlist = (plantId) => {
    setWishlist(prev => {
      const isPresent = prev.includes(plantId);
      if (isPresent) {
        triggerAlert('Removed plant from your wishlist');
        return prev.filter(id => id !== plantId);
      } else {
        triggerAlert('❤️ Added plant to your wishlist!');
        return [...prev, plantId];
      }
    });
  };

  // --- Virtual Garden Handlers ---
  const addToGarden = (plant) => {
    const isAlreadyPlanted = garden.some(item => item.plantId === plant.id && item.growth < 90);
    if (isAlreadyPlanted) {
      triggerAlert(`🌱 You already have a young ${plant.name} growing in your garden!`);
      return;
    }

    const newGardenItem = {
      instanceId: Date.now() + Math.floor(Math.random() * 1000),
      plantId: plant.id,
      name: plant.name,
      botanicalName: plant.botanicalName,
      image: plant.image,
      moisture: 100,
      growth: 10, // Start as sprout
      health: 100,
      wateringIntervalDays: plant.wateringIntervalDays,
      lastWatered: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setGarden(prev => [...prev, newGardenItem]);
    triggerAlert(`🌱 Planted a new ${plant.name} in your Virtual Garden! Check it out!`);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Dynamic Alerts Banner */}
      {alertMessage && (
        <div style={{
          position: 'fixed',
          bottom: '24px',
          left: '24px',
          backgroundColor: 'var(--primary-dark)',
          color: 'var(--cream)',
          padding: '12px 24px',
          borderRadius: 'var(--radius-md)',
          boxShadow: 'var(--shadow-lg)',
          zIndex: 300,
          fontFamily: 'var(--font-display)',
          fontWeight: '600',
          fontSize: '0.95rem',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          borderLeft: '4px solid var(--accent)',
          animation: 'fadeIn 0.3s ease-out'
        }}>
          <span>{alertMessage}</span>
        </div>
      )}

      {/* Navigation Header */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        wishlistCount={wishlist.length}
        gardenCount={garden.length}
        setIsCartOpen={setIsCartOpen}
      />

      {/* Main Content Area */}
      <main style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        {activeTab === 'shop' && (
          <>
            {/* Show landing page hero + shop section */}
            <Hero setActiveTab={setActiveTab} />
            <ProductSection 
              addToCart={addToCart}
              wishlist={wishlist}
              toggleWishlist={toggleWishlist}
              setSelectedPlant={setSelectedPlant}
              addToGarden={addToGarden}
            />
          </>
        )}

        {activeTab === 'quiz' && (
          <PlantQuiz 
            addToCart={addToCart}
            addToGarden={addToGarden}
            setSelectedPlant={setSelectedPlant}
          />
        )}

        {activeTab === 'garden' && (
          <VirtualGarden 
            garden={garden}
            setGarden={setGarden}
            setActiveTab={setActiveTab}
          />
        )}
      </main>

      {/* Shopping Cart Slider Drawer */}
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
        clearCart={clearCart}
      />

      {/* Plant Detail Quick View Modal */}
      {selectedPlant && (
        <PlantDetailModal 
          plant={selectedPlant}
          onClose={() => setSelectedPlant(null)}
          addToCart={addToCart}
          addToGarden={addToGarden}
        />
      )}

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />
    </div>
  );
}
