import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          Welcome to Our
          <span className="gradient-text"> Modern Website</span>
        </h1>
        <p className="hero-description">
          A beautiful, responsive static website built with React. 
          Showcase your content with style and elegance.
        </p>
        <div className="hero-buttons">
          <a href="#features" className="btn btn-primary">Explore Features</a>
          <a href="#about" className="btn btn-secondary">Learn More</a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="floating-card card-1"></div>
        <div className="floating-card card-2"></div>
        <div className="floating-card card-3"></div>
      </div>
    </section>
  );
};

export default Hero;
