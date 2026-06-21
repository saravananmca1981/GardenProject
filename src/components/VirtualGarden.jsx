import React, { useEffect, useState } from 'react';
import { Droplet, Sprout, Heart, Trash2, ArrowRight, Sun, AlertTriangle } from 'lucide-react';

export default function VirtualGarden({ garden, setGarden, setActiveTab }) {
  const [simulationSpeed, setSimulationSpeed] = useState(false);

  // Growth Stage calculation
  const getGrowthStage = (growth) => {
    if (growth < 25) return '🌱 Sprout';
    if (growth < 60) return '🌿 Sapling';
    if (growth < 90) return '🪴 Mature Plant';
    return '🌸 Blooming & Healthy';
  };

  // Water action
  const handleWater = (instanceId) => {
    setGarden(prev => prev.map(item => {
      if (item.instanceId === instanceId) {
        const newGrowth = Math.min(100, item.growth + 8);
        return {
          ...item,
          moisture: 100,
          growth: newGrowth,
          health: Math.min(100, item.health + 5),
          lastWatered: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
      }
      return item;
    }));
  };

  // Fertilize / Care action
  const handlePrune = (instanceId) => {
    setGarden(prev => prev.map(item => {
      if (item.instanceId === instanceId) {
        const newGrowth = Math.min(100, item.growth + 15);
        return {
          ...item,
          growth: newGrowth,
          health: Math.min(100, item.health + 10)
        };
      }
      return item;
    }));
  };

  // Remove plant from garden
  const handleRemove = (instanceId) => {
    setGarden(prev => prev.filter(item => item.instanceId !== instanceId));
  };

  // Simulate drying out over time
  useEffect(() => {
    const timer = setInterval(() => {
      setGarden(prev => prev.map(item => {
        // Decrease moisture based on water needs
        const dryRate = item.wateringIntervalDays ? Math.max(1, Math.round(15 / item.wateringIntervalDays)) : 3;
        const newMoisture = Math.max(0, item.moisture - dryRate);
        
        // Compute health impact
        let healthImpact = 0;
        if (newMoisture < 20) {
          healthImpact = -4; // dry plant loses health
        } else if (newMoisture > 95) {
          healthImpact = -1; // overwatered slightly drops
        } else {
          healthImpact = 1; // healthy range recovers health
        }
        
        const newHealth = Math.max(0, Math.min(100, item.health + healthImpact));

        return {
          ...item,
          moisture: newMoisture,
          health: newHealth
        };
      }));
    }, 4000); // every 4 seconds soil dries a bit

    return () => clearInterval(timer);
  }, [setGarden]);

  // Overall garden diagnostics
  const stats = React.useMemo(() => {
    if (garden.length === 0) return { avgHealth: 0, thirstyCount: 0 };
    const avgHealth = Math.round(garden.reduce((acc, curr) => acc + curr.health, 0) / garden.length);
    const thirstyCount = garden.filter(item => item.moisture < 30).length;
    return { avgHealth, thirstyCount };
  }, [garden]);

  return (
    <section className="garden-section container">
      {/* Banner */}
      <div className="garden-banner">
        <div className="garden-banner-content">
          <h2>My Virtual Botanical Garden</h2>
          <p>Care for your plants, log watering sessions, and watch them grow from sprouts into mature blooms. Remember to check their moisture levels daily!</p>
          
          {garden.length > 0 && (
            <div className="garden-stats-row">
              <div className="garden-stat-badge">
                Average Health: <strong>{stats.avgHealth}%</strong>
              </div>
              <div className="garden-stat-badge" style={{ borderColor: stats.thirstyCount > 0 ? 'var(--error)' : '' }}>
                {stats.thirstyCount > 0 ? (
                  <span style={{ color: 'var(--error)', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 'bold' }}>
                    <AlertTriangle size={16} /> {stats.thirstyCount} Need Water
                  </span>
                ) : (
                  <span style={{ color: 'var(--accent-light)' }}>✓ All Plants Hydrated</span>
                )}
              </div>
              <div className="garden-stat-badge">
                Total Species: <strong>{garden.length}</strong>
              </div>
            </div>
          )}
        </div>
        <div className="garden-logo-decor">🪴</div>
      </div>

      {garden.length === 0 ? (
        /* Empty Garden State */
        <div className="garden-intro animate-fade-in">
          <div className="garden-intro-icon">
            <Sprout size={40} />
          </div>
          <h3>Your Greenhouse is Empty</h3>
          <p>You haven't planted anything in your virtual garden yet. Browse our plant catalog or take our finder quiz to adopt some beautiful plants and start tracking their growth!</p>
          <button className="btn btn-primary" onClick={() => setActiveTab('shop')}>
            Go to Shop <ArrowRight size={16} />
          </button>
        </div>
      ) : (
        /* Garden Grid List */
        <div className="garden-grid">
          {garden.map((item) => {
            const isThirsty = item.moisture < 30;
            const isCritical = item.moisture < 15;
            
            return (
              <div key={item.instanceId} className="garden-card animate-fade-in">
                {/* Header */}
                <div className="garden-card-header">
                  <img src={item.image} alt={item.name} className="garden-card-img" />
                  <div className="garden-card-title-box">
                    <h3>{item.name}</h3>
                    <p>{item.botanicalName}</p>
                    <span className="garden-card-stage">{getGrowthStage(item.growth)}</span>
                  </div>
                </div>

                {/* Body Metrics */}
                <div className="garden-card-body">
                  {/* Moisture Bar */}
                  <div className="care-metric">
                    <div className="care-metric-header">
                      <span className="metric-name">
                        <Droplet size={14} style={{ color: '#3b82f6' }} /> Soil Moisture
                      </span>
                      <span style={{ fontWeight: 'bold', color: isThirsty ? 'var(--error)' : 'var(--success)' }}>
                        {item.moisture}%
                      </span>
                    </div>
                    <div className="moisture-bar-container">
                      <div 
                        className={`moisture-bar ${isCritical ? 'danger' : isThirsty ? 'warning' : ''}`}
                        style={{ width: `${item.moisture}%` }}
                      />
                    </div>
                  </div>

                  {/* Growth Progress Bar */}
                  <div className="growth-progress-container">
                    <div className="growth-header">
                      <span>Growth Progress</span>
                      <span style={{ fontWeight: 'bold' }}>{item.growth}%</span>
                    </div>
                    <div className="growth-bar-container">
                      <div className="growth-bar" style={{ width: `${item.growth}%` }} />
                    </div>
                  </div>

                  {/* Health Indicator */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '20px', borderTop: '1px solid var(--border-color)', paddingTop: '12px' }}>
                    <span style={{ color: 'var(--text-light)' }}>Health Score:</span>
                    <span style={{ fontWeight: '700', color: item.health > 70 ? 'var(--success)' : item.health > 40 ? 'var(--warning)' : 'var(--error)' }}>
                      {item.health}%
                    </span>
                  </div>

                  {/* Last Watered */}
                  {item.lastWatered && (
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginBottom: '16px', fontStyle: 'italic' }}>
                      Last watered: {item.lastWatered}
                    </div>
                  )}

                  {/* Action Row */}
                  <div className="garden-actions">
                    <button 
                      className="btn btn-accent"
                      onClick={() => handleWater(item.instanceId)}
                      title="Restore Soil Moisture to 100%"
                    >
                      <Droplet size={14} /> Water
                    </button>
                    
                    <button 
                      className="btn btn-secondary"
                      onClick={() => handlePrune(item.instanceId)}
                      disabled={item.growth >= 100}
                      title="Boost growth score"
                    >
                      Prune & Feed
                    </button>

                    <button 
                      className="icon-btn"
                      style={{ border: '1px solid var(--border-color)', width: '40px', height: '40px' }}
                      onClick={() => handleRemove(item.instanceId)}
                      title="Remove plant from greenhouse"
                    >
                      <Trash2 size={16} style={{ color: 'var(--text-light)' }} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
