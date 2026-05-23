import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { carsData } from '../data/CarsData';
import { FaStar, FaGasPump, FaCog, FaUsers, FaCheckCircle } from 'react-icons/fa';

// CarDetails page - displays detailed information about a specific car
const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const car = carsData.find(c => c.id === parseInt(id));

  // If car not found
  if (!car) {
    return (
      <div className="not-found">
        <h2>Car not found</h2>
        <Link to="/cars" className="btn btn-primary">Back to Cars</Link>
      </div>
    );
  }

  return (
    <div className="car-details-page">
      <div className="container">
        <button onClick={() => navigate(-1)} className="back-btn">
          ← Back
        </button>
        
        <div className="details-grid">
          {/* Car Image */}
          <div className="car-image-section">
            <img src={car.image} alt={car.name} />
          </div>
          
          {/* Car Info */}
          <div className="car-info-section">
            <h1>{car.name}</h1>
            <div className="rating">
              <FaStar className="star" />
              <span>{car.rating} / 5</span>
            </div>
            <div className="price">
              <span className="amount">${car.price}</span>
              <span className="period">/ day</span>
            </div>
            <div className="specs">
              <div className="spec">
                <FaGasPump />
                <span>{car.fuel}</span>
              </div>
              <div className="spec">
                <FaCog />
                <span>{car.fuel === 'Electric' ? 'Automatic' : 'Automatic'}</span>
              </div>
              <div className="spec">
                <FaUsers />
                <span>5 Seats</span>
              </div>
            </div>
            <p className="description">{car.description}</p>
            
            <h3>Features</h3>
            <ul className="features-list">
              {car.features.map((feature, index) => (
                <li key={index}>
                  <FaCheckCircle className="check" />
                  {feature}
                </li>
              ))}
            </ul>
            
            <Link to={`/booking?car=${car.id}`} className="btn btn-primary book-now">
              Book This Car Now
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        .car-details-page {
          padding: 2rem 0;
          min-height: calc(100vh - 200px);
        }
        .back-btn {
          background: none;
          border: none;
          font-size: 1rem;
          color: #e63946;
          cursor: pointer;
          margin-bottom: 2rem;
          display: inline-block;
        }
        .details-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
        }
        .car-image-section img {
          width: 100%;
          border-radius: 20px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }
        .car-info-section h1 {
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
        }
        .rating {
          display: flex;
          align-items: center;
          gap: 5px;
          margin-bottom: 1rem;
        }
        .star {
          color: #ffc107;
        }
        .price {
          margin-bottom: 1rem;
        }
        .amount {
          font-size: 2rem;
          font-weight: bold;
          color: #e63946;
        }
        .period {
          color: #666;
        }
        .specs {
          display: flex;
          gap: 1.5rem;
          margin: 1.5rem 0;
          padding: 1rem 0;
          border-top: 1px solid #eee;
          border-bottom: 1px solid #eee;
        }
        .spec {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #555;
        }
        .description {
          color: #666;
          line-height: 1.6;
          margin-bottom: 1.5rem;
        }
        .features-list {
          list-style: none;
          margin: 1rem 0 2rem;
        }
        .features-list li {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 10px;
        }
        .check {
          color: #28a745;
        }
        .book-now {
          display: inline-block;
          width: 100%;
          text-align: center;
        }
        .not-found {
          text-align: center;
          padding: 4rem;
        }
        @media (max-width: 768px) {
          .details-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .car-info-section h1 {
            font-size: 1.8rem;
          }
        }
      `}</style>
    </div>
  );
};

export default CarDetails;