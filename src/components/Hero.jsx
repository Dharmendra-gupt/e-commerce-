import React from 'react';
import './Hero.css';
import heroImg from '../assets/hero-headphone.png';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="container hero-container">
        <div className="hero-content fade-in">
          <h1 className="hero-title">
            The Future of <br />
            <span>Sound</span> Is Here.
          </h1>
          <p className="hero-subtitle">
            Experience unparalleled audio precision with the new Zenith X-1. 
            Crafted for those who demand perfection.
          </p>
          <div className="hero-btns">
            <button className="btn-primary">Shop Now</button>
            <button className="btn-secondary">Learn More</button>
          </div>
        </div>
        <div className="hero-image-wrapper fade-in">
          <div className="hero-glow"></div>
          <img src={heroImg} alt="Zenith X-1 Headphone" className="hero-img" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
