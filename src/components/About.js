import React from 'react';
import { useApp } from '../context/AppContext';
import './About.css';

const About = () => {
  const { t } = useApp();
  
  const features = [
    {
      icon: '🌱',
      title: t('naturalIngredients'),
      description: t('naturalIngredientsDesc')
    },
    {
      icon: '👨‍🍳',
      title: t('experiencedBaristas'),
      description: t('experiencedBaristasDesc')
    },
    {
      icon: '💝',
      title: t('withLove'),
      description: t('withLoveDesc')
    },
    {
      icon: '⭐',
      title: t('bestQuality'),
      description: t('bestQualityDesc')
    }
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="section-title">{t('aboutUs')}</h2>
            <p className="about-description">
              {t('aboutText1')}
            </p>
            <p className="about-description">
              {t('aboutText2')}
            </p>
            <p className="about-description">
              {t('aboutText3')}
            </p>
          </div>
          <div className="about-features">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;


