import React from 'react';
import './Features.css';

const Features = () => {
  const features = [
    {
      icon: '🚀',
      title: 'Fast Performance',
      description: 'Lightning-fast loading times and optimized for the best user experience.'
    },
    {
      icon: '📱',
      title: 'Responsive Design',
      description: 'Looks perfect on all devices - desktop, tablet, and mobile.'
    },
    {
      icon: '🎨',
      title: 'Modern UI',
      description: 'Beautiful, clean design with smooth animations and transitions.'
    },
    {
      icon: '⚡',
      title: 'Easy to Use',
      description: 'Intuitive interface that anyone can navigate effortlessly.'
    },
    {
      icon: '🔒',
      title: 'Secure',
      description: 'Built with security best practices and modern web standards.'
    },
    {
      icon: '🌐',
      title: 'SEO Friendly',
      description: 'Optimized for search engines to maximize your online presence.'
    }
  ];

  return (
    <section id="features" className="features">
      <div className="features-container">
        <h2 className="section-title">Features</h2>
        <p className="section-subtitle">
          Everything you need for a modern, professional website
        </p>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
