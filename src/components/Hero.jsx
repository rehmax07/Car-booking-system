import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">
          Book Your <span className="accent">Dream Car</span> Today
        </h1>
        <p className="hero-subtitle">
          Experience luxury, comfort, and performance with DriveEase. 
          Choose from our premium fleet of vehicles at affordable prices.
        </p>
        <div className="hero-buttons">
          <Link to="/cars" className="btn btn-primary">
            Book Now <FaArrowRight className="btn-icon" />
          </Link>
          <Link to="/about" className="btn btn-outline">
            Learn More
          </Link>
        </div>
      </div>
      <div className="hero-stats">
        <div className="stat">
          <h3>200+</h3>
          <p>Premium Cars</p>
        </div>
        <div className="stat">
          <h3>50k+</h3>
          <p>Happy Customers</p>
        </div>
        <div className="stat">
          <h3>24/7</h3>
          <p>Support</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;