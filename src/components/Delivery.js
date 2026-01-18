import React from 'react';
import { useApp } from '../context/AppContext';
import './Delivery.css';

const Delivery = () => {
  const { t, language } = useApp();
  
  const deliveryOptions = [
    {
      id: 1,
      title: language === 'ru' ? 'Самовывоз' : 'Pickup',
      description: language === 'ru'
        ? 'Заберите заказ в нашем кафе бесплатно'
        : 'Pick up your order at our cafe for free',
      icon: '🏪',
      price: language === 'ru' ? 'Бесплатно' : 'Free'
    },
    {
      id: 2,
      title: language === 'ru' ? 'Доставка курьером' : 'Courier Delivery',
      description: language === 'ru'
        ? 'Доставка в течение 30-60 минут по городу'
        : 'Delivery within 30-60 minutes in the city',
      icon: '🚚',
      price: language === 'ru' ? '200' : '200'
    },
    {
      id: 3,
      title: language === 'ru' ? 'Бесплатная доставка' : 'Free Delivery',
      description: language === 'ru'
        ? 'При заказе от 1000 доставка бесплатная'
        : 'Free delivery for orders over 1000',
      icon: '🎁',
      price: language === 'ru' ? 'От 1000' : 'From 1000'
    },
  ];

  const paymentMethods = [
    { id: 1, name: language === 'ru' ? 'Наличные' : 'Cash', icon: '💵' },
    { id: 2, name: language === 'ru' ? 'Карта' : 'Card', icon: '💳' },
    { id: 3, name: language === 'ru' ? 'Онлайн' : 'Online', icon: '📱' },
  ];

  return (
    <section id="delivery" className="delivery">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{t('deliveryTitle')}</h2>
          <p className="section-subtitle">{t('deliverySubtitle')}</p>
        </div>
        <div className="delivery-content">
          <div className="delivery-options">
            <h3 className="delivery-section-title">
              {language === 'ru' ? 'Способы доставки' : 'Delivery Options'}
            </h3>
            <div className="delivery-grid">
              {deliveryOptions.map((option) => (
                <div key={option.id} className="delivery-card">
                  <div className="delivery-icon">{option.icon}</div>
                  <h4 className="delivery-card-title">{option.title}</h4>
                  <p className="delivery-card-description">{option.description}</p>
                  <div className="delivery-price">{option.price}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="payment-methods">
            <h3 className="delivery-section-title">
              {language === 'ru' ? 'Способы оплаты' : 'Payment Methods'}
            </h3>
            <div className="payment-grid">
              {paymentMethods.map((method) => (
                <div key={method.id} className="payment-card">
                  <div className="payment-icon">{method.icon}</div>
                  <p className="payment-name">{method.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Delivery;

