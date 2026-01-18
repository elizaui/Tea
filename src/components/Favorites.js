import React from 'react';
import { useApp } from '../context/AppContext';
import './Favorites.css';

const Favorites = () => {
  const {
    favorites,
    toggleFavorite,
    addToCart,
    isFavoritesOpen,
    setIsFavoritesOpen,
    t
  } = useApp();

  if (!isFavoritesOpen) return null;

  return (
    <>
      <div className="favorites-overlay" onClick={() => setIsFavoritesOpen(false)}></div>
      <div className="favorites-sidebar">
        <div className="favorites-header">
          <h2>{t('yourFavorites')}</h2>
          <button className="favorites-close" onClick={() => setIsFavoritesOpen(false)}>×</button>
        </div>
        <div className="favorites-content">
          {favorites.length === 0 ? (
            <div className="favorites-empty">
              <p>{t('emptyFavorites')}</p>
            </div>
          ) : (
            <div className="favorites-items">
              {favorites.map((item) => (
                <div key={item.id} className="favorites-item">
                  <div className="favorites-item-image">
                    {item.image ? (
                      <img src={item.image} alt={item.name} />
                    ) : (
                      <div className="favorites-item-placeholder" style={{ background: item.gradient }}>
                        🧋
                      </div>
                    )}
                  </div>
                  <div className="favorites-item-info">
                    <h4>{item.name}</h4>
                    <p className="favorites-item-description">{item.description}</p>
                    <p className="favorites-item-price">{item.price}</p>
                  </div>
                  <div className="favorites-item-actions">
                    <button
                      onClick={() => addToCart(item)}
                      className="add-to-cart-btn"
                    >
                      {t('addToCart')}
                    </button>
                    <button
                      onClick={() => toggleFavorite(item)}
                      className="remove-favorite-btn"
                      title={t('removeFromFavorites')}
                    >
                      ❤️
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Favorites;

