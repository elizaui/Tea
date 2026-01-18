import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import './Contact.css';

const Contact = () => {
  const { t, language } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(t('thankYouMessage'));
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{t('contactUs')}</h2>
          <p className="section-subtitle">
            {t('contactSubtitle')}
          </p>
        </div>
        <div className="contact-content">
          <div className="contact-map-section">
            <h3 className="map-title">{language === 'ru' ? 'Мы на карте' : 'Find us on map'}</h3>
            <div className="map-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3048.799475424786!2d74.58384201548668!3d42.88013057918523!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x389ec81915fbaa0b%3A0x9cd2db3a2ccda2b2!2s109%2F1%20Turusbekova%20St%2C%20Bishkek%2C%20Kyrgyzstan!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
                width="100%"
                height="400"
                style={{ border: 0, borderRadius: '15px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Bubble Tea Cafe Location"
              ></iframe>
            </div>
          </div>
          <div className="contact-info-form-wrapper">
            <div className="contact-info">
              <div className="info-card">
                <div className="info-icon">📍</div>
                <h3>{t('address')}</h3>
                <p>{language === 'ru' ? 'г. Бишкек, ул. Турусбекова, 109/1' : 'Bishkek, Turusbekova St., 109/1'}</p>
              </div>
              <div className="info-card">
                <div className="info-icon">📞</div>
                <h3>{t('phone')}</h3>
                <p>+996 500 009 009</p>
              </div>
              <div className="info-card">
                <div className="info-icon">✉️</div>
                <h3>{t('email')}</h3>
                <p>info@bubbleteacafe.ru</p>
              </div>
              <div className="info-card">
                <div className="info-icon">🕐</div>
                <h3>{t('workingHours')}</h3>
                <p>{language === 'ru' ? 'Пн-Вс: 10:00 - 22:00' : 'Mon-Sun: 10:00 - 22:00'}</p>
              </div>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">{t('yourName')}</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder={t('yourName')}
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder={t('yourEmail')}
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">{language === 'ru' ? 'Сообщение' : 'Message'}</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  placeholder={t('yourMessage')}
                ></textarea>
              </div>
              <button type="submit" className="submit-button">
                {t('sendMessage')}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;


