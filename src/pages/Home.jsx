import React, { useState } from 'react';
import Hero from '../components/Hero';
import CarCard from '../components/CarCard';
import { carsData } from '../data/CarsData';
import { FaStar, FaQuoteLeft, FaQuestionCircle } from 'react-icons/fa';

// Home page - main landing page
const Home = () => {
  const [showAllCars, setShowAllCars] = useState(false);
  const featuredCars = carsData.slice(0, 4); // Show first 4 cars as featured

  // Testimonials data
  const testimonials = [
    { id: 1, name: "John Doe", car: "BMW M4", text: "Amazing experience! The car was in perfect condition.", rating: 5 },
    { id: 2, name: "Sarah Johnson", car: "Tesla Model S", text: "Smooth booking process and great customer service.", rating: 5 },
    { id: 3, name: "Michael Chen", car: "Audi RS7", text: "Will definitely use DriveEase again!", rating: 4 }
  ];

  // FAQ data
  const faqs = [
    { q: "What documents do I need?", a: "Valid driver's license, passport/ID, and credit card." },
    { q: "Is there a mileage limit?", a: "No, all our rentals come with unlimited mileage." },
    { q: "Can I cancel my booking?", a: "Free cancellation up to 24 hours before pickup." }
  ];

  return (
    <div>
      <Hero />
      
      {/* Featured Cars Section */}
      <section className="featured-cars">
        <div className="container">
          <h2 className="section-title">Featured <span>Cars</span></h2>
          <div className="cars-grid">
            {featuredCars.map(car => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </div>
      </section>
      
      {/* Why Choose Us Section */}
      <section className="why-choose">
        <div className="container">
          <h2 className="section-title">Why Choose <span>DriveEase</span></h2>
          <div className="features-grid">
            <div className="feature">
              <div className="feature-icon">🚗</div>
              <h3>Premium Fleet</h3>
              <p>Wide selection of luxury and premium vehicles</p>
            </div>
            <div className="feature">
              <div className="feature-icon">💰</div>
              <h3>Best Price Guarantee</h3>
              <p>Competitive rates with no hidden fees</p>
            </div>
            <div className="feature">
              <div className="feature-icon">🛡️</div>
              <h3>Full Insurance</h3>
              <p>Comprehensive coverage for peace of mind</p>
            </div>
            <div className="feature">
              <div className="feature-icon">⏰</div>
              <h3>24/7 Support</h3>
              <p>Round-the-clock customer assistance</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section className="testimonials">
        <div className="container">
          <h2 className="section-title">What Our <span>Customers Say</span></h2>
          <div className="testimonials-grid">
            {testimonials.map(t => (
              <div key={t.id} className="testimonial-card">
                <FaQuoteLeft className="quote-icon" />
                <p>{t.text}</p>
                <div className="testimonial-rating">
                  {[...Array(t.rating)].map((_, i) => <FaStar key={i} className="star" />)}
                </div>
                <h4>{t.name}</h4>
                <small>{t.car}</small>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section className="faq">
        <div className="container">
          <h2 className="section-title">Frequently Asked <span>Questions</span></h2>
          <div className="faq-grid">
            {faqs.map((faq, index) => (
              <div key={index} className="faq-item">
                <div className="faq-question">
                  <FaQuestionCircle />
                  <h3>{faq.q}</h3>
                </div>
                <p>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .featured-cars, .why-choose, .testimonials, .faq {
          padding: 4rem 0;
        }
        .cars-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
          margin-top: 2rem;
        }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          text-align: center;
        }
        .feature {
          padding: 2rem;
          background: white;
          border-radius: 15px;
          box-shadow: 0 5px 20px rgba(0,0,0,0.05);
          transition: transform 0.3s;
        }
        .feature:hover {
          transform: translateY(-5px);
        }
        .feature-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }
        .testimonials {
          background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
          color: white;
        }
        .testimonials .section-title {
          color: white;
        }
        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }
        .testimonial-card {
          background: rgba(255,255,255,0.1);
          padding: 2rem;
          border-radius: 15px;
          backdrop-filter: blur(10px);
        }
        .quote-icon {
          font-size: 2rem;
          margin-bottom: 1rem;
          opacity: 0.5;
        }
        .testimonial-rating {
          display: flex;
          gap: 5px;
          margin: 1rem 0;
        }
        .testimonial-rating .star {
          color: #ffc107;
        }
        .faq-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }
        .faq-item {
          background: white;
          padding: 1.5rem;
          border-radius: 15px;
          box-shadow: 0 5px 20px rgba(0,0,0,0.05);
        }
        .faq-question {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 1rem;
          color: #e63946;
        }
        @media (max-width: 768px) {
          .featured-cars, .why-choose, .testimonials, .faq {
            padding: 2rem 0;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;