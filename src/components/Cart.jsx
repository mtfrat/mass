import { useState } from 'react'
import './Cart.css'

function Cart({ isOpen, setIsOpen, cartItems, removeFromCart, updateQuantity, totalPrice }) {
  const [showCheckout, setShowCheckout] = useState(false)
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  })

  const handleInputChange = (e) => {
    setCustomerInfo(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleCheckout = () => {
    if (!customerInfo.name || !customerInfo.email || !customerInfo.phone) {
      alert('Por favor completa todos los campos obligatorios')
      return
    }

    // Aquí integrarías con Mercado Pago
    alert('Función en desarrollo - Integración con Mercado Pago próximamente')
    
    // Reset
    setShowCheckout(false)
    setCustomerInfo({ name: '', email: '', phone: '', address: '' })
    setIsOpen(false)
  }

  if (!isOpen) return null

  return (
    <div className="cart-overlay" onClick={() => setIsOpen(false)}>
      <div className="cart-sidebar" onClick={e => e.stopPropagation()}>
        <div className="cart-header">
          <h3>Carrito de Compras</h3>
          <button className="close-cart" onClick={() => setIsOpen(false)}>
            ✕
          </button>
        </div>

        {!showCheckout ? (
          <>
            <div className="cart-items">
              {cartItems.length === 0 ? (
                <div className="empty-cart">
                  <p>Tu carrito está vacío</p>
                  <span className="empty-cart-icon">🛒</span>
                </div>
              ) : (
                cartItems.map(item => (
                  <div key={item.id} className="cart-item">
                    <div className="item-image">
                      <span>{item.image}</span>
                    </div>
                    
                    <div className="item-details">
                      <h4>{item.name}</h4>
                      <p className="item-brand">{item.brand}</p>
                      <p className="item-price">${item.price.toLocaleString()}</p>
                    </div>
                    
                    <div className="item-controls">
                      <div className="quantity-controls">
                        <button
                          className="quantity-btn"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          -
                        </button>
                        <span className="quantity">{item.quantity}</span>
                        <button
                          className="quantity-btn"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      
                      <button
                        className="remove-item"
                        onClick={() => removeFromCart(item.id)}
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="cart-footer">
                <div className="cart-total">
                  <strong>Total: ${totalPrice.toLocaleString()}</strong>
                </div>
                
                <button
                  className="checkout-btn"
                  onClick={() => setShowCheckout(true)}
                >
                  Proceder al Pago
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="checkout-form">
            <h4>Información de Contacto</h4>
            
            <div className="form-group">
              <label>Nombre Completo *</label>
              <input
                type="text"
                name="name"
                value={customerInfo.name}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Email *</label>
              <input
                type="email"
                name="email"
                value={customerInfo.email}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Teléfono *</label>
              <input
                type="tel"
                name="phone"
                value={customerInfo.phone}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Dirección de Entrega</label>
              <textarea
                name="address"
                value={customerInfo.address}
                onChange={handleInputChange}
                rows="3"
                placeholder="Calle, número, ciudad, código postal"
              />
            </div>

            <div className="order-summary">
              <h4>Resumen del Pedido</h4>
              {cartItems.map(item => (
                <div key={item.id} className="summary-item">
                  <span>{item.name} x{item.quantity}</span>
                  <span>${(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
              <div className="summary-total">
                <strong>Total: ${totalPrice.toLocaleString()}</strong>
              </div>
            </div>

            <div className="checkout-actions">
              <button
                className="back-btn"
                onClick={() => setShowCheckout(false)}
              >
                Volver al Carrito
              </button>
              
              <button
                className="pay-btn"
                onClick={handleCheckout}
              >
                Pagar con Mercado Pago
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Cart