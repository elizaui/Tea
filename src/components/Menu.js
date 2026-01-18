import React from 'react';
import { useApp } from '../context/AppContext';
import { FiHeart } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import './Menu.css';

const Menu = () => {
  const { t, addToCart, toggleFavorite, isFavorite } = useApp();

  const menuItems = [
    {
      id: 1,
      name: 'Классический бабл ти',
      description: 'Традиционный черный чай с молоком и жемчужинами тапиоки',
      price: '290',
      image: 'https://i.pinimg.com/736x/fd/b4/b7/fdb4b7735ce1deff184a7c915ed6e95e.jpg',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      id: 2,
      name: 'Манго бабл ти',
      description: 'Освежающий зеленый чай с сочным манго и фруктовыми жемчужинами',
      price: '320',
      image: 'https://i.pinimg.com/736x/c6/17/9d/c6179d2160fad298b8100bf460c5152a.jpg',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      id: 3,
      name: 'Клубничный бабл ти',
      description: 'Сладкий молочный чай с клубникой и жевательными шариками',
      price: '310',
      image: 'https://i.pinimg.com/736x/aa/b7/22/aab72249d9631fc4a56d0dc45effbff3.jpg',
      gradient: 'linear-gradient(135deg, #ff6b9d 0%, #c44569 100%)'
    },
    {
      id: 4,
      name: 'Матча бабл ти',
      description: 'Японский матча чай с молоком и натуральными добавками',
      price: '340',
      image: 'https://i.pinimg.com/736x/5e/82/9d/5e829d3c9768f5af59ed0f88aa1b440a.jpg',
      gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
    },
    {
      id: 5,
      name: 'Сникерс бабл ти',
      description: 'Невероятно вкусный тирамису в формате бабл ти',
      price: '350',
      image: 'https://i.pinimg.com/1200x/bb/5d/16/bb5d161dcd9ea0be08feef9a8dc7df6e.jpg',
      gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)'
    },
    {
      id: 6,
      name: 'Ванильный бабл ти',
      description: 'Нежный ванильный чай с молоком и карамельными жемчужинами',
      price: '300',
      image: 'https://i.pinimg.com/1200x/e1/2c/97/e12c97e9e3dd8fdd40db05fe740361d3.jpg',
      gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)'
    }
  ];

  return (
    <section id="menu" className="menu">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{t('ourMenu')}</h2>
          <p className="section-subtitle">{t('menuSubtitle')}</p>
        </div>

        <div className="menu-grid">
          {menuItems.map((item) => (
            <div key={item.id} className="menu-item">
              <div className="menu-item-image">
                <img src={item.image} alt={item.name} />
              </div>

              <h3 className="menu-item-name">{item.name}</h3>
              <p className="menu-item-description">{item.description}</p>

              <div className="menu-item-footer">
                <span className="menu-item-price">{item.price}</span>

                <div className="menu-item-actions">
                  <button
                    className={`favorite-btn ${isFavorite(item.id) ? 'active' : ''}`}
                    onClick={() => toggleFavorite(item)}
                  >
                    {isFavorite(item.id)
                      ? <FaHeart className="fav-icon filled" />
                      : <FiHeart className="fav-icon" />
                    }
                  </button>

                  <button
                    className="menu-item-button"
                    onClick={() => addToCart(item)}
                  >
                    {t('addToCart')}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;

