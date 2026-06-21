import React, { useState } from 'react';
import { Sun, Droplet, ShieldCheck, RefreshCw, ShoppingBag, Sprout, ArrowRight, ArrowLeft } from 'lucide-react';
import { plants } from '../data/plants';

export default function PlantQuiz({ addToCart, addToGarden, setSelectedPlant }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState({
    sunlight: '',
    water: '',
    petFriendly: null
  });

  const totalSteps = 3;

  const handleSelectAnswer = (key, value) => {
    setAnswers(prev => ({ ...prev, [key]: value }));
  };

  const nextStep = () => {
    if (currentStep < totalSteps) setCurrentStep(prev => prev + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(prev => prev - 1);
  };

  const restartQuiz = () => {
    setAnswers({ sunlight: '', water: '', petFriendly: null });
    setCurrentStep(1);
  };

  // Filter recommendations based on answers
  const recommendations = React.useMemo(() => {
    if (currentStep <= totalSteps) return [];
    
    return plants.filter(plant => {
      // 1. Sunlight matching
      const sunMatches = !answers.sunlight || plant.sunlight.toLowerCase().includes(answers.sunlight.toLowerCase());
      
      // 2. Watering matching
      const waterMatches = !answers.water || plant.water.toLowerCase() === answers.water.toLowerCase();
      
      // 3. Pet safety matching
      const petMatches = answers.petFriendly === null || !answers.petFriendly || plant.petFriendly;
      
      return sunMatches && waterMatches && petMatches;
    });
  }, [currentStep, answers]);

  // Fallback recommendations if zero perfect matches
  const fallbackRecommendations = React.useMemo(() => {
    if (currentStep <= totalSteps || recommendations.length > 0) return [];
    
    // Just match pet friendliness + sunlight, relaxing water needs
    return plants.filter(plant => {
      const sunMatches = !answers.sunlight || plant.sunlight.toLowerCase().includes(answers.sunlight.toLowerCase());
      const petMatches = answers.petFriendly === null || !answers.petFriendly || plant.petFriendly;
      return sunMatches && petMatches;
    }).slice(0, 3);
  }, [currentStep, answers, recommendations]);

  return (
    <section className="quiz-section">
      <div className="container">
        {currentStep <= totalSteps ? (
          /* QUIZ QUESTIONS STEPS */
          <div className="quiz-container animate-fade-in">
            {/* Step progress bar */}
            <div className="quiz-progress">
              {Array.from({ length: totalSteps }).map((_, i) => (
                <div 
                  key={i} 
                  className={`progress-bar-step ${i + 1 <= currentStep ? 'active' : ''}`}
                />
              ))}
            </div>

            {/* STEP 1: SUNLIGHT */}
            {currentStep === 1 && (
              <div className="quiz-step animate-fade-in">
                <span className="hero-tagline" style={{ marginBottom: '8px' }}>Step 1 of 3</span>
                <h3 className="quiz-question">How much sunlight does your plant's spot receive?</h3>
                <p className="quiz-subtitle">Sunlight is crucial for photosynthesizing, let's select what best describes the location.</p>
                
                <div className="quiz-options">
                  <button 
                    className={`quiz-option ${answers.sunlight === 'Low Light' ? 'selected' : ''}`}
                    onClick={() => handleSelectAnswer('sunlight', 'Low Light')}
                  >
                    <div className="option-icon"><Sun size={20} style={{ opacity: 0.5 }} /></div>
                    <div className="option-details">
                      <h4>Low Light</h4>
                      <p>North windows, deep rooms, or office spaces without direct skylight.</p>
                    </div>
                  </button>

                  <button 
                    className={`quiz-option ${answers.sunlight === 'Indirect Light' ? 'selected' : ''}`}
                    onClick={() => handleSelectAnswer('sunlight', 'Indirect Light')}
                  >
                    <div className="option-icon"><Sun size={20} /></div>
                    <div className="option-details">
                      <h4>Bright, Indirect Light</h4>
                      <p>Near east or west windows, diffused light through sheer curtains.</p>
                    </div>
                  </button>

                  <button 
                    className={`quiz-option ${answers.sunlight === 'Full Sun' ? 'selected' : ''}`}
                    onClick={() => handleSelectAnswer('sunlight', 'Full Sun')}
                  >
                    <div className="option-icon" style={{ backgroundColor: 'var(--gold-dark)', color: 'var(--white)' }}><Sun size={20} /></div>
                    <div className="option-details">
                      <h4>Full Sun</h4>
                      <p>Direct south-facing window sill, open balcony, or outdoor patio.</p>
                    </div>
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: WATERING */}
            {currentStep === 2 && (
              <div className="quiz-step animate-fade-in">
                <span className="hero-tagline" style={{ marginBottom: '8px' }}>Step 2 of 3</span>
                <h3 className="quiz-question">What is your typical plant watering style?</h3>
                <p className="quiz-subtitle">Be honest! We have options for both forgetful owners and eager carers.</p>
                
                <div className="quiz-options">
                  <button 
                    className={`quiz-option ${answers.water === 'Low' ? 'selected' : ''}`}
                    onClick={() => handleSelectAnswer('water', 'Low')}
                  >
                    <div className="option-icon"><Droplet size={20} style={{ opacity: 0.4 }} /></div>
                    <div className="option-details">
                      <h4>Low-Maintenance ("Forgetful")</h4>
                      <p>I tend to forget. I want tough plants that only need water every 10–14 days.</p>
                    </div>
                  </button>

                  <button 
                    className={`quiz-option ${answers.water === 'Medium' ? 'selected' : ''}`}
                    onClick={() => handleSelectAnswer('water', 'Medium')}
                  >
                    <div className="option-icon"><Droplet size={20} style={{ color: '#3b82f6' }} /></div>
                    <div className="option-details">
                      <h4>Regular Schedule ("Hands-on")</h4>
                      <p>I can water weekly. Happy to check the soil moisture levels once or twice a week.</p>
                    </div>
                  </button>

                  <button 
                    className={`quiz-option ${answers.water === 'High' ? 'selected' : ''}`}
                    onClick={() => handleSelectAnswer('water', 'High')}
                  >
                    <div className="option-icon" style={{ backgroundColor: '#dbeafe', color: '#1d4ed8' }}><Droplet size={20} /></div>
                    <div className="option-details">
                      <h4>High Moisture ("Pamperer")</h4>
                      <p>I love tending! Misting daily, damp soil requirements, and maximum humidity care.</p>
                    </div>
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: PET SAFETY */}
            {currentStep === 3 && (
              <div className="quiz-step animate-fade-in">
                <span className="hero-tagline" style={{ marginBottom: '8px' }}>Step 3 of 3</span>
                <h3 className="quiz-question">Do you have curious pets running around?</h3>
                <p className="quiz-subtitle">Some plant leaves contain calcium oxalate crystals which can irritate dogs and cats.</p>
                
                <div className="quiz-options">
                  <button 
                    className={`quiz-option ${answers.petFriendly === true ? 'selected' : ''}`}
                    onClick={() => handleSelectAnswer('petFriendly', true)}
                  >
                    <div className="option-icon" style={{ color: 'var(--success)' }}><ShieldCheck size={20} /></div>
                    <div className="option-details">
                      <h4>Yes, I need Pet-Safe Plants</h4>
                      <p>Only show plants that are 100% non-toxic and completely safe if chewed.</p>
                    </div>
                  </button>

                  <button 
                    className={`quiz-option ${answers.petFriendly === false ? 'selected' : ''}`}
                    onClick={() => handleSelectAnswer('petFriendly', false)}
                  >
                    <div className="option-icon"><RefreshCw size={20} /></div>
                    <div className="option-details">
                      <h4>No, show all plants</h4>
                      <p>I have no pets, or my plants will be placed completely out of reach.</p>
                    </div>
                  </button>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="quiz-nav">
              <button 
                className="btn btn-secondary" 
                onClick={prevStep}
                disabled={currentStep === 1}
                style={{ opacity: currentStep === 1 ? 0.5 : 1 }}
              >
                <ArrowLeft size={16} /> Back
              </button>

              {currentStep < totalSteps ? (
                <button 
                  className="btn btn-primary" 
                  onClick={nextStep}
                  disabled={
                    (currentStep === 1 && !answers.sunlight) ||
                    (currentStep === 2 && !answers.water)
                  }
                  style={{ opacity: ((currentStep === 1 && !answers.sunlight) || (currentStep === 2 && !answers.water)) ? 0.5 : 1 }}
                >
                  Continue <ArrowRight size={16} />
                </button>
              ) : (
                <button 
                  className="btn btn-accent" 
                  onClick={() => setCurrentStep(4)}
                  disabled={answers.petFriendly === null}
                  style={{ opacity: answers.petFriendly === null ? 0.5 : 1 }}
                >
                  Generate Recommendations <Sprout size={16} />
                </button>
              )}
            </div>
          </div>
        ) : (
          /* QUIZ RESULTS VIEW */
          <div className="animate-fade-in" style={{ width: '100%' }}>
            <div className="results-header">
              <span className="hero-tagline">Your Match Results</span>
              <h2>Your Perfect Botanicals</h2>
              <p>Based on your selections: <strong>{answers.sunlight}</strong>, <strong>{answers.water === 'Low' ? 'Low-Maintenance' : answers.water === 'Medium' ? 'Weekly' : 'High moisture'}</strong> care, and <strong>{answers.petFriendly ? 'Pet-Safe' : 'Any'}</strong> toxicity profile.</p>
              
              <button className="btn btn-secondary" style={{ marginTop: '20px' }} onClick={restartQuiz}>
                <RefreshCw size={16} /> Retake Quiz
              </button>
            </div>

            {recommendations.length > 0 ? (
              <div className="results-grid">
                {recommendations.map(plant => (
                  <div key={plant.id} className="plant-card" style={{ maxWidth: '340px', margin: '0 auto' }}>
                    <div className="card-img-wrapper" style={{ paddingTop: '100%' }}>
                      <img src={plant.image} alt={plant.name} className="card-img" />
                      <span className="badge card-badge badge-easy" style={{ backgroundColor: 'var(--accent)' }}>{Math.round(plant.rating * 20)}% Match</span>
                    </div>
                    <div className="card-info" style={{ textAlign: 'left' }}>
                      <span className="card-category">{plant.category} • {plant.difficulty}</span>
                      <h3 className="card-name">{plant.name}</h3>
                      <p className="card-botanical">{plant.botanicalName}</p>
                      <div className="card-footer">
                        <span className="card-price">${plant.price.toFixed(2)}</span>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button className="btn btn-secondary" style={{ padding: '8px 12px', fontSize: '0.8rem' }} onClick={() => setSelectedPlant(plant)}>Details</button>
                          <button className="add-cart-btn" onClick={() => addToCart(plant, 1)}><ShoppingBag size={18} /></button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : fallbackRecommendations.length > 0 ? (
              <div>
                <div style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '32px' }}>
                  <p>We couldn't find a 100% matching plant for that exact combination, but here are some excellent near matches:</p>
                </div>
                <div className="results-grid">
                  {fallbackRecommendations.map(plant => (
                    <div key={plant.id} className="plant-card" style={{ maxWidth: '340px', margin: '0 auto' }}>
                      <div className="card-img-wrapper" style={{ paddingTop: '100%' }}>
                        <img src={plant.image} alt={plant.name} className="card-img" />
                        <span className="badge card-badge badge-medium" style={{ backgroundColor: 'var(--gold)' }}>Best Alternative</span>
                      </div>
                      <div className="card-info" style={{ textAlign: 'left' }}>
                        <span className="card-category">{plant.category} • {plant.difficulty}</span>
                        <h3 className="card-name">{plant.name}</h3>
                        <p className="card-botanical">{plant.botanicalName}</p>
                        <div className="card-footer">
                          <span className="card-price">${plant.price.toFixed(2)}</span>
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <button className="btn btn-secondary" style={{ padding: '8px 12px', fontSize: '0.8rem' }} onClick={() => setSelectedPlant(plant)}>Details</button>
                            <button className="add-cart-btn" onClick={() => addToCart(plant, 1)}><ShoppingBag size={18} /></button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="empty-catalog" style={{ backgroundColor: 'var(--white)', borderRadius: 'var(--radius-md)', padding: '60px' }}>
                <h3>No recommendations found</h3>
                <p style={{ marginTop: '8px', marginBottom: '24px' }}>Try resetting the quiz and relaxing some preferences.</p>
                <button className="btn btn-primary" onClick={restartQuiz}>Restart Quiz</button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
