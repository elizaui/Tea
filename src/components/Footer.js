import React from 'react';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <div className="footer-logo">
            <span className="footer-logo-icon">🧋</span>
            <span className="footer-logo-text">Bubble Tea Cafe</span>
          </div>
          <p className="footer-description">
            Лучшее место для любителей bubble tea. 
            Мы создаем незабываемые моменты и потрясающие вкусы.
          </p>
        </div>
        <div className="footer-section">
          <h3 className="footer-title">Быстрые ссылки</h3>
          <ul className="footer-links">
            <li><a href="#home">Главная</a></li>
            <li><a href="#menu">Меню</a></li>
            <li><a href="#about">О нас</a></li>
            <li><a href="#contact">Контакты</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3 className="footer-title">Контакты</h3>
          <ul className="footer-contact">
            <li>📍 г. бишкек, ул. Ленская, д. 123</li>
            <li>📞 +996 500 009 009</li>
            <li>✉️ info@bubbleteacafe.ru</li>
          </ul>
        </div>
        <div className="footer-section">
          <h3 className="footer-title">Социальные сети</h3>
          <div className="social-links">
            <a href="#" className="social-link" aria-label="Instagram">📷</a>
            <a href="#" className="social-link" aria-label="VK">💬</a>
            <a href="#" className="social-link" aria-label="Telegram">✈️</a>
            <a href="#" className="social-link" aria-label="WhatsApp">💚</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 Bubble Tea Cafe. Все права защищены.</p>
        <button className="scroll-to-top" onClick={scrollToTop} aria-label="Наверх">
          ⬆️
        </button>
      </div>
    </footer>
  );
};

export default Footer;




