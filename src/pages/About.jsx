import React from 'react';
import { FaHistory, FaUsers, FaAward, FaGlobe } from 'react-icons/fa';

// About page - company information
const About = () => {
  return (
    <div className="about-page">
      <div className="about-hero">
        <h1>About DriveEase</h1>
        <p>Your trusted partner for premium car rentals since 2020</p>
      </div>
      
      <div className="container">
        <div className="about-story">
          <h2>Our Story</h2>
          <p>
            DriveEase was founded with a simple mission: to provide luxury car rental experiences 
            that are accessible, affordable, and unforgettable. What started as a small fleet of 
            5 cars has grown into one of the most trusted car rental services in the industry.
          </p>
          <p>
            We believe that driving a premium car should be an experience, not just a transaction. 
            That's why we maintain every vehicle to the highest standards and provide exceptional 
            customer service.
          </p>
        </div>
        
        <div className="stats-grid">
          <div className="stat-card">
            <FaHistory className="stat-icon" />
            <h3>4+ Years</h3>
            <p>Of Excellence</p>
          </div>
          <div className="stat-card">
            <FaUsers className="stat-icon" />
            <h3>50,000+</h3>
            <p>Happy Customers</p>
          </div>
          <div className="stat-card">
            <FaAward className="stat-icon" />
            <h3>200+</h3>
            <p>Premium Cars</p>
          </div>
          <div className="stat-card">
            <FaGlobe className="stat-icon" />
            <h3>10+</h3>
            <p>Locations</p>
          </div>
        </div>
        
        <div className="values-section">
          <h2>Our Values</h2>
          <div className="values-grid">
            <div className="value">
              <h3>Quality First</h3>
              <p>Every car in our fleet undergoes rigorous maintenance checks</p>
            </div>
            <div className="value">
              <h3>Customer Centric</h3>
              <p>Your satisfaction is our top priority</p>
            </div>
            <div className="value">
              <h3>Transparency</h3>
              <p>No hidden fees, honest pricing</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .about-hero {
          background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
          color: white;
          text-align: center;
          padding: 4rem 2rem;
        }
        .about-hero h1 {
          font-size: 3rem;
          margin-bottom: 1rem;
        }
        .about-story {
          padding: 3rem 0;
          text-align: center;
          max-width: 800px;
          margin: 0 auto;
        }
        .about-story h2 {
          font-size: 2rem;
          margin-bottom: 1.5rem;
        }
        .about-story p {
          color: #666;
          line-height: 1.8;
          margin-bottom: 1rem;
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 2rem;
          padding: 3rem 0;
        }
        .stat-card {
          text-align: center;
          padding: 2rem;
          background: white;
          border-radius: 15px;
          box-shadow: 0 5px 20px rgba(0,0,0,0.05);
        }
        .stat-icon {
          font-size: 3rem;
          color: #e63946;
          margin-bottom: 1rem;
        }
        .values-section {
          padding: 3rem 0;
          text-align: center;
        }
        .values-section h2 {
          font-size: 2rem;
          margin-bottom: 2rem;
        }
        .values-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }
        .value {
          padding: 2rem;
          background: #f8f9fa;
          border-radius: 15px;
        }
        @media (max-width: 768px) {
          .about-hero h1 {
            font-size: 2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default About;