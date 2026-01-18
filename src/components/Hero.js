import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './Hero.css';

const Hero = () => {
  const { language } = useApp();

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            {language === 'ru' ? 'Добро пожаловать в' : 'Welcome to'}
            <span className="highlight"> Bubble Tea Cafe</span>
          </h1>

          {/* Текст про Bubble Tea */}
          <p className="hero-subtitle">
            {language === 'ru'
              ? 'Bubble Tea Cafe — это место, где каждый напиток — маленькое приключение. Мы смешиваем качественный чай, натуральное молоко и свежие топпинги, чтобы создать уникальные вкусы, которые дарят радость и настроение. В нашем меню ты найдёшь классические бабл ти, фруктовые коктейли, смузи и авторские напитки. Каждый заказ можно собрать по своему вкусу: выбрать сладость, размер, лед и топпинги.'
              : 'Bubble Tea Cafe is where every drink is a small adventure. We blend premium tea, natural milk, and fresh toppings to create unique flavors that bring joy and good mood. Our menu includes classic bubble tea, fruity cocktails, smoothies, and signature drinks. Each order can be customized: choose sweetness, size, ice level, and toppings.'}
          </p>

          
          <Link to="/menu" className="cta-button">
            {language === 'ru' ? 'Смотреть меню' : 'View Menu'}
          </Link>
        </div>

        <div className="hero-image">
          <div className="bubble bubble-1">🧋</div>
          <div className="bubble bubble-2">🥤</div>
          <div className="bubble bubble-3">✨</div>
        </div>
      </div>

      <div className="hero-wave">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path
            d="M0,60 C300,100 600,20 900,60 C1050,80 1150,40 1200,60 L1200,120 L0,120 Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;

