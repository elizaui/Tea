import React from 'react';
import { useApp } from '../context/AppContext';
import './Gallery.css';

const Gallery = () => {
  const { t } = useApp();
  
  const galleryItems = [
    { id: 1, emoji: '🧋', gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
    { id: 2, emoji: '🥭', gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
    { id: 3, emoji: '🍓', gradient: 'linear-gradient(135deg, #ff6b9d 0%, #c44569 100%)' },
    { id: 4, emoji: '🍵', gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)' },
    { id: 5, emoji: '☕', gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)' },
    { id: 6, emoji: '🌿', gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)' },
    { id: 7, emoji: '🍑', gradient: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)' },
    { id: 8, emoji: '🍇', gradient: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)' },
  ];

  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{t('galleryTitle')}</h2>
          <p className="section-subtitle">{t('gallerySubtitle')}</p>
        </div>
        <div className="gallery-grid">
          {galleryItems.map((item) => (
            <div key={item.id} className="gallery-item">
              <div className="gallery-item-content" style={{ background: item.gradient }}>
                <span className="gallery-emoji">{item.emoji}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;



