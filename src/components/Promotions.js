import React from 'react';
import { useApp } from '../context/AppContext';
import './Promotions.css';

const Promotions = () => {
  const { t, language } = useApp();
  
  const promotions = [
    {
      id: 1,
      title: language === 'ru' ? 'Скидка 20% на первый заказ' : '20% off first order',
      description: language === 'ru' 
        ? 'Получите скидку 20% на первый заказ при регистрации'
        : 'Get 20% off your first order when you sign up',
      icon: '🎉',
      gradient: 'linear-gradient(135deg, #ff6b9d 0%, #c44569 100%)'
    },
    {
      id: 2,
      title: language === 'ru' ? '2 по цене 1 в выходные' : 'Buy 2 Get 1 Free on weekends',
      description: language === 'ru'
        ? 'Каждые выходные покупайте два напитка и получайте третий бесплатно'
        : 'Every weekend buy two drinks and get the third one free',
      icon: '🎁',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      id: 3,
      title: language === 'ru' ? 'Бесплатная доставка от 1000' : 'Free delivery from 1000',
      description: language === 'ru'
        ? 'Закажите на сумму от 1000 и получите бесплатную доставку'
        : 'Order from 1000 and get free delivery',
      icon: '🚚',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
  ];

  return (
    <section id="promotions" className="promotions">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{t('promotionsTitle')}</h2>
          <p className="section-subtitle">{t('promotionsSubtitle')}</p>
        </div>
        <div className="promotions-grid">
          {promotions.map((promo) => (
            <div key={promo.id} className="promotion-card">
              <div className="promotion-icon" style={{ background: promo.gradient }}>
                {promo.icon}
              </div>
              <h3 className="promotion-title">{promo.title}</h3>
              <p className="promotion-description">{promo.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Promotions;

