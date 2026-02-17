import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="about-content">
          <h2 className="section-title">About Us</h2>
          <div className="about-text">
            <p>
              We are passionate about creating beautiful, functional websites that 
              make a lasting impression. Our static website is built with modern 
              technologies and best practices to ensure the best possible experience 
              for your visitors.
            </p>
            <p>
              This website is powered by React, a powerful JavaScript library for 
              building user interfaces. It's fast, responsive, and designed to be 
              easily customizable to fit your needs.
            </p>
            <div className="about-stats">
              <div className="stat">
                <h3>100%</h3>
                <p>Responsive</p>
              </div>
              <div className="stat">
                <h3>Fast</h3>
                <p>Performance</p>
              </div>
              <div className="stat">
                <h3>Modern</h3>
                <p>Technology</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
