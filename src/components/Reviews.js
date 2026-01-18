import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import './Reviews.css';

const Reviews = () => {
  const { t, language } = useApp();

  const [reviews, setReviews] = useState([
    {
      id: 1,
      name: language === 'ru' ? 'Марал' : 'Anna',
      rating: 5,
      text: language === 'ru'
        ? 'Лучший бабл ти в городе! Всегда свежие ингредиенты и отличный сервис.'
        : 'Best bubble tea in town! Always fresh ingredients and great service.',
      avatar: '👩'
    },
    {
      id: 2,
      name: language === 'ru' ? 'Канат' : 'Michael',
      rating: 5,
      text: language === 'ru'
        ? 'Очень вкусно! Особенно рекомендую манго бабл ти.'
        : 'Very tasty! Especially recommend the mango bubble tea.',
      avatar: '👨'
    },
  ]);

  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');

  const handleAddReview = (e) => {
    e.preventDefault();

    if (!name.trim() || !text.trim()) {
      alert(language === 'ru' ? 'Заполните имя и отзыв!' : 'Fill in your name and review!');
      return;
    }

    const newReview = {
      id: Date.now(),
      name,
      rating,
      text,
      avatar: '🧋',
    };

    setReviews(prev => [newReview, ...prev]);

    setName('');
    setRating(5);
    setText('');
  };

  return (
    <section id="reviews" className="reviews">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{t('reviewsTitle')}</h2>
          <p className="section-subtitle">{t('reviewsSubtitle')}</p>
        </div>

        {/* ===== ФОРМА ОТЗЫВА ===== */}
        <form className="review-form" onSubmit={handleAddReview}>
          <input
            type="text"
            className="review-input"
            placeholder={language === 'ru' ? 'Ваше имя' : 'Your name'}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <div className="review-stars">
            {[1,2,3,4,5].map(star => (
              <span
                key={star}
                className={star <= rating ? 'filled-star' : 'empty-star'}
                onClick={() => setRating(star)}
              >
                ⭐
              </span>
            ))}
          </div>

          <textarea
            className="review-textarea"
            placeholder={language === 'ru' ? 'Ваш отзыв...' : 'Your review...'}
            value={text}
            onChange={(e) => setText(e.target.value)}
          ></textarea>

          <button type="submit" className="review-button">
            {language === 'ru' ? 'Опубликовать отзыв' : 'Publish Review'}
          </button>
        </form>

        {/* ===== СПИСОК ОТЗЫВОВ ===== */}
        <div className="reviews-grid">
          {reviews.map(review => (
            <div key={review.id} className="review-card">
              <div className="review-header">
                <div className="review-avatar">{review.avatar}</div>
                <div className="review-info">
                  <h4 className="review-name">{review.name}</h4>
                  <div className="review-rating">{'⭐'.repeat(review.rating)}</div>
                </div>
              </div>
              <p className="review-text">{review.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;



