import React, { useState } from 'react';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, ArrowLeft, CheckCircle, CreditCard, MapPin } from 'lucide-react';

export default function CartDrawer({ 
  isOpen, 
  onClose, 
  cart, 
  updateQuantity, 
  removeFromCart, 
  clearCart 
}) {
  const [step, setStep] = useState(1); // Steps: 1: Cart, 2: Shipping, 3: Payment, 4: Success
  const [shippingForm, setShippingForm] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    zip: ''
  });
  const [paymentForm, setPaymentForm] = useState({
    cardNumber: '',
    expiry: '',
    cvv: ''
  });
  const [errors, setErrors] = useState({});

  if (!isOpen) return null;

  // Subtotals
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 50 || subtotal === 0 ? 0 : 8.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleQtyChange = (itemId, currentQty, amount) => {
    const nextQty = currentQty + amount;
    if (nextQty > 0) {
      updateQuantity(itemId, nextQty);
    } else {
      removeFromCart(itemId);
    }
  };

  // Stepper handlers
  const validateShipping = () => {
    const errs = {};
    if (!shippingForm.fullName.trim()) errs.fullName = 'Full Name is required';
    if (!shippingForm.email.trim() || !/\S+@\S+\.\S+/.test(shippingForm.email)) errs.email = 'Valid Email is required';
    if (!shippingForm.address.trim()) errs.address = 'Street Address is required';
    if (!shippingForm.city.trim()) errs.city = 'City is required';
    if (!shippingForm.zip.trim() || shippingForm.zip.trim().length < 5) errs.zip = 'Valid Zip code is required';
    
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validatePayment = () => {
    const errs = {};
    const cardNum = paymentForm.cardNumber.replace(/\s+/g, '');
    if (!cardNum || cardNum.length < 16) errs.cardNumber = 'Valid 16-digit card number is required';
    if (!paymentForm.expiry.trim() || !/^\d{2}\/\d{2}$/.test(paymentForm.expiry)) errs.expiry = 'MM/YY required';
    if (!paymentForm.cvv.trim() || paymentForm.cvv.trim().length !== 3) errs.cvv = '3-digit CVV required';
    
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNextStep = () => {
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      if (validateShipping()) setStep(3);
    } else if (step === 3) {
      if (validatePayment()) {
        setStep(4);
      }
    }
  };

  const handlePrevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleCloseAndReset = () => {
    if (step === 4) {
      clearCart();
      setStep(1);
      setShippingForm({ fullName: '', email: '', address: '', city: '', zip: '' });
      setPaymentForm({ cardNumber: '', expiry: '', cvv: '' });
    }
    onClose();
  };

  return (
    <div className="cart-drawer-backdrop" onClick={handleCloseAndReset}>
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="cart-header">
          <h2>
            <ShoppingBag size={22} style={{ color: 'var(--accent)' }} /> 
            {step === 4 ? 'Order Complete' : 'Your Basket'}
          </h2>
          <button className="close-drawer-btn" onClick={handleCloseAndReset} aria-label="Close cart">
            <X size={20} />
          </button>
        </div>

        {/* Stepper Dot Progress */}
        {step < 4 && (
          <div className="checkout-stepper-indicator">
            <div className={`stepper-dot ${step >= 1 ? 'completed' : ''}`} title="Cart" />
            <div className={`stepper-dot ${step === 2 ? 'active' : step > 2 ? 'completed' : ''}`} title="Shipping" />
            <div className={`stepper-dot ${step === 3 ? 'active' : ''}`} title="Payment" />
          </div>
        )}

        {/* STEP 1: CART ITEMS VIEW */}
        {step === 1 && (
          <div className="cart-items-container">
            {cart.length === 0 ? (
              <div className="cart-empty">
                <ShoppingBag className="cart-empty-icon" size={60} style={{ margin: '0 auto 16px' }} />
                <h3>Your basket is empty</h3>
                <p style={{ marginTop: '8px' }}>Explore the catalog to add some fresh greens.</p>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} className="cart-item-img" />
                  <div className="cart-item-details">
                    <h3 className="cart-item-name">{item.name}</h3>
                    <p className="cart-item-price">${item.price.toFixed(2)} each</p>
                    
                    <div className="cart-item-row">
                      <div className="cart-qty-widget">
                        <button className="cart-qty-btn" onClick={() => handleQtyChange(item.id, item.quantity, -1)} aria-label="Decrease quantity">
                          <Minus size={12} />
                        </button>
                        <span className="cart-qty-val">{item.quantity}</span>
                        <button className="cart-qty-btn" onClick={() => handleQtyChange(item.id, item.quantity, 1)} aria-label="Increase quantity">
                          <Plus size={12} />
                        </button>
                      </div>

                      <button 
                        className="cart-remove-btn" 
                        onClick={() => removeFromCart(item.id)}
                        title="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* STEP 2: SHIPPING INFO */}
        {step === 2 && (
          <div className="form-container">
            <h3 className="form-title"><MapPin size={16} style={{ marginRight: '6px', verticalAlign: 'middle', color: 'var(--accent)' }} /> Delivery Details</h3>
            
            <div className="form-group form-group-full" style={{ marginBottom: '16px' }}>
              <label>Full Name</label>
              <input 
                type="text" 
                className="input-field" 
                placeholder="Jane Doe"
                value={shippingForm.fullName}
                onChange={(e) => setShippingForm({ ...shippingForm, fullName: e.target.value })}
              />
              {errors.fullName && <span className="form-error">{errors.fullName}</span>}
            </div>

            <div className="form-group form-group-full" style={{ marginBottom: '16px' }}>
              <label>Email Address</label>
              <input 
                type="email" 
                className="input-field" 
                placeholder="jane@example.com"
                value={shippingForm.email}
                onChange={(e) => setShippingForm({ ...shippingForm, email: e.target.value })}
              />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className="form-group form-group-full" style={{ marginBottom: '16px' }}>
              <label>Street Address</label>
              <input 
                type="text" 
                className="input-field" 
                placeholder="123 Garden Ln"
                value={shippingForm.address}
                onChange={(e) => setShippingForm({ ...shippingForm, address: e.target.value })}
              />
              {errors.address && <span className="form-error">{errors.address}</span>}
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label>City</label>
                <input 
                  type="text" 
                  className="input-field" 
                  placeholder="Greenwood"
                  value={shippingForm.city}
                  onChange={(e) => setShippingForm({ ...shippingForm, city: e.target.value })}
                />
                {errors.city && <span className="form-error">{errors.city}</span>}
              </div>
              <div className="form-group">
                <label>Zip Code</label>
                <input 
                  type="text" 
                  className="input-field" 
                  placeholder="90210"
                  value={shippingForm.zip}
                  onChange={(e) => setShippingForm({ ...shippingForm, zip: e.target.value })}
                />
                {errors.zip && <span className="form-error">{errors.zip}</span>}
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: PAYMENT DETAILS */}
        {step === 3 && (
          <div className="form-container">
            <h3 className="form-title"><CreditCard size={16} style={{ marginRight: '6px', verticalAlign: 'middle', color: 'var(--accent)' }} /> Payment Details</h3>

            <div className="form-group form-group-full" style={{ marginBottom: '16px' }}>
              <label>Card Number</label>
              <input 
                type="text" 
                className="input-field" 
                placeholder="1234 5678 1234 5678"
                maxLength="19"
                value={paymentForm.cardNumber}
                onChange={(e) => {
                  // Basic formatting
                  const val = e.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim();
                  setPaymentForm({ ...paymentForm, cardNumber: val });
                }}
              />
              {errors.cardNumber && <span className="form-error">{errors.cardNumber}</span>}
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label>Expiry Date</label>
                <input 
                  type="text" 
                  className="input-field" 
                  placeholder="MM/YY"
                  maxLength="5"
                  value={paymentForm.expiry}
                  onChange={(e) => {
                    let val = e.target.value.replace(/\D/g, '');
                    if (val.length > 2) val = val.substring(0, 2) + '/' + val.substring(2, 4);
                    setPaymentForm({ ...paymentForm, expiry: val });
                  }}
                />
                {errors.expiry && <span className="form-error">{errors.expiry}</span>}
              </div>
              <div className="form-group">
                <label>CVV</label>
                <input 
                  type="password" 
                  className="input-field" 
                  placeholder="***"
                  maxLength="3"
                  value={paymentForm.cvv}
                  onChange={(e) => setPaymentForm({ ...paymentForm, cvv: e.target.value.replace(/\D/g, '') })}
                />
                {errors.cvv && <span className="form-error">{errors.cvv}</span>}
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: ORDER SUCCESS VIEW */}
        {step === 4 && (
          <div className="success-container animate-fade-in">
            <div className="success-icon">
              <CheckCircle size={40} />
            </div>
            <h3>Order Confirmed!</h3>
            <p>Your plants are being prepared. An email notification has been sent to <strong>{shippingForm.email}</strong>.</p>
            
            {/* Receipt Summary */}
            <div className="receipt-box">
              <div className="receipt-line">
                <span>Receipt ID:</span>
                <strong>#SS-{Math.floor(100000 + Math.random() * 900000)}</strong>
              </div>
              <div className="receipt-line">
                <span>Ship To:</span>
                <strong>{shippingForm.fullName}</strong>
              </div>
              <div className="receipt-line">
                <span>Address:</span>
                <strong>{shippingForm.address}, {shippingForm.city}</strong>
              </div>
              <div className="receipt-line total">
                <span>Amount Paid:</span>
                <strong>${total.toFixed(2)}</strong>
              </div>
            </div>

            <button className="btn btn-primary" style={{ width: '100%' }} onClick={handleCloseAndReset}>
              Continue Shopping
            </button>
          </div>
        )}

        {/* Drawer Footer Price Summary */}
        {step < 4 && (
          <div className="cart-footer">
            <div className="summary-line">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-line">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="summary-line">
              <span>Tax (8%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="summary-line total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            {cart.length > 0 && (
              <div className="cart-actions">
                <button 
                  className="btn btn-accent" 
                  onClick={handleNextStep}
                >
                  {step === 1 ? 'Checkout Now' : step === 2 ? 'Continue to Payment' : 'Confirm Order'} 
                  <ArrowRight size={16} />
                </button>
                {step > 1 && (
                  <button 
                    className="btn btn-secondary" 
                    onClick={handlePrevStep}
                  >
                    <ArrowLeft size={16} /> Back
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
