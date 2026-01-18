import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import './Cart.css';

const Cart = () => {
  const {
    cart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    cartTotal,
    cartCount,
    isCartOpen,
    setIsCartOpen,
    t,
    language
  } = useApp();

  const [showCheckout, setShowCheckout] = useState(false);
  const [checkoutData, setCheckoutData] = useState({
    name: '',
    phone: '',
    address: '',
    comment: ''
  });

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setShowCheckout(true);
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    const orderInfo = {
      items: cart,
      total: cartTotal,
      customer: checkoutData
    };
    
    alert(
      language === 'ru' 
        ? `Заказ оформлен! Сумма: ${cartTotal.toFixed(0)}₽\nМы свяжемся с вами в ближайшее время.`
        : `Order placed! Total: ${cartTotal.toFixed(0)}₽\nWe will contact you soon.`
    );
    
    clearCart();
    setShowCheckout(false);
    setCheckoutData({ name: '', phone: '', address: '', comment: '' });
    setIsCartOpen(false);
  };

  const handleCheckoutChange = (e) => {
    setCheckoutData({
      ...checkoutData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <>
      <div className="cart-overlay" onClick={() => setIsCartOpen(false)}></div>
      <div className="cart-sidebar">
        <div className="cart-header">
          <h2>{t('yourCart')}</h2>
          <button className="cart-close" onClick={() => setIsCartOpen(false)}>×</button>
        </div>
        <div className="cart-content">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <p>{t('emptyCart')}</p>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cart.map((item) => (
                  <div key={item.id} className="cart-item">
                    <div className="cart-item-image">
                      {item.image ? (
                        <img src={item.image} alt={item.name} />
                      ) : (
                        <div className="cart-item-placeholder" style={{ background: item.gradient }}>
                          🧋
                        </div>
                      )}
                    </div>
                    <div className="cart-item-info">
                      <h4>{item.name}</h4>
                      <p className="cart-item-price">{item.price}</p>
                    </div>
                    <div className="cart-item-controls">
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        className="quantity-btn"
                      >
                        −
                      </button>
                      <span className="quantity">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        className="quantity-btn"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="remove-btn"
                      title={t('remove')}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
              <div className="cart-footer">
                <div className="cart-total">
                  <span>{t('total')}:</span>
                  <span className="total-price">{cartTotal.toFixed(0)}₽</span>
                </div>
                <div className="cart-actions">
                  <button onClick={clearCart} className="clear-btn">
                    {t('clearCart')}
                  </button>
                  <button className="checkout-btn" onClick={handleCheckout}>
                    {t('checkout')}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
      
      {showCheckout && (
        <div className="checkout-modal">
          <div className="checkout-overlay" onClick={() => setShowCheckout(false)}></div>
          <div className="checkout-content">
            <div className="checkout-header">
              <h3>{language === 'ru' ? 'Оформление заказа' : 'Checkout'}</h3>
              <button className="checkout-close" onClick={() => setShowCheckout(false)}>×</button>
            </div>
            <form className="checkout-form" onSubmit={handleCheckoutSubmit}>
              <div className="checkout-summary">
                <h4>{language === 'ru' ? 'Ваш заказ' : 'Your order'}</h4>
                {cart.map((item) => (
                  <div key={item.id} className="checkout-item">
                    <span>{item.name} x{item.quantity}</span>
                    <span>{(parseFloat(item.price.replace('₽', '')) * item.quantity).toFixed(0)}₽</span>
                  </div>
                ))}
                <div className="checkout-total">
                  <span>{t('total')}:</span>
                  <span>{cartTotal.toFixed(0)}₽</span>
                </div>
              </div>
              <div className="checkout-fields">
                <div className="checkout-field">
                  <label>{language === 'ru' ? 'Имя' : 'Name'}</label>
                  <input
                    type="text"
                    name="name"
                    value={checkoutData.name}
                    onChange={handleCheckoutChange}
                    required
                  />
                </div>
                <div className="checkout-field">
                  <label>{language === 'ru' ? 'Телефон' : 'Phone'}</label>
                  <input
                    type="tel"
                    name="phone"
                    value={checkoutData.phone}
                    onChange={handleCheckoutChange}
                    required
                  />
                </div>
                <div className="checkout-field">
                  <label>{language === 'ru' ? 'Адрес доставки' : 'Delivery Address'}</label>
                  <input
                    type="text"
                    name="address"
                    value={checkoutData.address}
                    onChange={handleCheckoutChange}
                    required
                  />
                </div>
                <div className="checkout-field">
                  <label>{language === 'ru' ? 'Комментарий' : 'Comment'}</label>
                  <textarea
                    name="comment"
                    value={checkoutData.comment}
                    onChange={handleCheckoutChange}
                    rows="3"
                  />
                </div>
              </div>
              <button type="submit" className="checkout-submit-btn">
                {language === 'ru' ? 'Подтвердить заказ' : 'Confirm Order'}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Cart;

