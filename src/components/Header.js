import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { FiHeart, FiShoppingCart } from 'react-icons/fi';
import './Header.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const {
    t,
    cartCount,
    favorites,
    setIsCartOpen,
    setIsFavoritesOpen,
    toggleLanguage,
    language
  } = useApp();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        isMobileMenuOpen &&
        !e.target.closest('.nav') &&
        !e.target.closest('.mobile-menu-btn')
      ) {
        setIsMobileMenuOpen(false);
      }
    };

    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.addEventListener('click', handleClickOutside);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <Link to="/" className="logo">
          <span className="logo-icon">🧋</span>
          <span className="logo-text">Bubble Tea Cafe</span>
        </Link>

        {isMobileMenuOpen && (
          <div
            className="nav-overlay"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}

        <nav className={`nav ${isMobileMenuOpen ? 'open' : ''}`}>
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>{t('home')}</Link>
          <Link to="/menu" className={location.pathname === '/menu' ? 'active' : ''}>{t('menu')}</Link>
          <Link to="/about" className={location.pathname === '/about' ? 'active' : ''}>{t('about')}</Link>
          <Link to="/gallery" className={location.pathname === '/gallery' ? 'active' : ''}>{t('gallery')}</Link>
          <Link to="/promotions" className={location.pathname === '/promotions' ? 'active' : ''}>{t('promotions')}</Link>
          <Link to="/reviews" className={location.pathname === '/reviews' ? 'active' : ''}>{t('reviews')}</Link>
          <Link to="/blog" className={location.pathname === '/blog' ? 'active' : ''}>{t('blog')}</Link>
          <Link to="/delivery" className={location.pathname === '/delivery' ? 'active' : ''}>{t('delivery')}</Link>
          <Link to="/contact" className={location.pathname === '/contact' ? 'active' : ''}>{t('contact')}</Link>
        </nav>

        <div className="header-actions">
          <button
            className="language-btn"
            onClick={toggleLanguage}
          >
            <span>{language === 'ru' ? '🇷🇺 EN' : '🇬🇧 RU'}</span>
          </button>

          <button
            className="favorites-btn"
            onClick={() => setIsFavoritesOpen(true)}
          >
            <FiHeart className="icon" />
            {favorites.length > 0 && (
              <span className="badge">{favorites.length}</span>
            )}
          </button>

          <button
            className="cart-btn"
            onClick={() => setIsCartOpen(true)}
          >
            <FiShoppingCart className="icon" />
            {cartCount > 0 && (
              <span className="badge">{cartCount}</span>
            )}
          </button>

          <button
            className={`mobile-menu-btn ${isMobileMenuOpen ? 'active' : ''}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;


