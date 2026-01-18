import React from 'react';
import { useApp } from '../context/AppContext';
import './Blog.css';

const Blog = () => {
  const { t, language } = useApp();
  
  const blogPosts = [
    {
      id: 1,
      title: language === 'ru' ? 'История бабл ти' : 'History of Bubble Tea',
      excerpt: language === 'ru'
        ? 'Узнайте, как появился этот популярный напиток и как он завоевал мир.'
        : 'Learn how this popular drink appeared and how it conquered the world.',
      date: '2024-01-15',
      icon: '📖'
    },
    {
      id: 2,
      title: language === 'ru' ? 'Польза тапиоки' : 'Benefits of Tapioca',
      excerpt: language === 'ru'
        ? 'Почему жемчужины тапиоки полезны для здоровья и как их правильно готовить.'
        : 'Why tapioca pearls are good for health and how to prepare them correctly.',
      date: '2024-01-10',
      icon: '💚'
    },
    {
      id: 3,
      title: language === 'ru' ? 'Новые вкусы сезона' : 'New Seasonal Flavors',
      excerpt: language === 'ru'
        ? 'Представляем новые вкусы, которые идеально подходят для этого времени года.'
        : 'Introducing new flavors that are perfect for this time of year.',
      date: '2024-01-05',
      icon: '🍃'
    },
  ];

  return (
    <section id="blog" className="blog">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{t('blogTitle')}</h2>
          <p className="section-subtitle">{t('blogSubtitle')}</p>
        </div>
        <div className="blog-grid">
          {blogPosts.map((post) => (
            <div key={post.id} className="blog-card">
              <div className="blog-icon">{post.icon}</div>
              <div className="blog-date">{post.date}</div>
              <h3 className="blog-title">{post.title}</h3>
              <p className="blog-excerpt">{post.excerpt}</p>
              <button className="blog-read-more">
                {language === 'ru' ? 'Читать далее' : 'Read More'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;

