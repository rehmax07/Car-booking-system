import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaGasPump, FaCar } from 'react-icons/fa';

// CarCard component - displays individual car information in a card format
const CarCard = ({ car }) => {
  return (
    <div className="car-card">
      <div className="car-image">
        <img src={car.image} alt={car.name} />
        <div className="car-rating">
          <FaStar className="star-icon" />
          <span>{car.rating}</span>
        </div>
      </div>
      <div className="car-info">
        <h3>{car.name}</h3>
        <div className="car-details">
          <span><FaGasPump /> {car.fuel}</span>
          <span><FaCar /> {car.fuel === 'Electric' ? 'Electric' : 'Automatic'}</span>
        </div>
        <div className="car-price">
          <span className="price">${car.price}</span>
          <span className="per-day">/ day</span>
        </div>
        <div className="card-buttons">
          <Link to={`/cars/${car.id}`} className="btn-details">
            View Details
          </Link>
          <Link to={`/booking?car=${car.id}`} className="btn-book">
            Book Now
          </Link>
        </div>
      </div>

      <style>{`
        .car-card {
          background: white;
          border-radius: 15px;
          overflow: hidden;
          box-shadow: 0 5px 20px rgba(0,0,0,0.1);
          transition: transform 0.3s, box-shadow 0.3s;
        }
        .car-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 35px rgba(0,0,0,0.2);
        }
        .car-image {
          position: relative;
          height: 200px;
          overflow: hidden;
        }
        .car-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s;
        }
        .car-card:hover .car-image img {
          transform: scale(1.05);
        }
        .car-rating {
          position: absolute;
          top: 10px;
          right: 10px;
          background: rgba(0,0,0,0.7);
          padding: 5px 10px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          gap: 5px;
          color: white;
        }
        .star-icon {
          color: #ffc107;
        }
        .car-info {
          padding: 1.5rem;
        }
        .car-info h3 {
          margin-bottom: 0.5rem;
          font-size: 1.3rem;
        }
        .car-details {
          display: flex;
          gap: 1rem;
          margin-bottom: 1rem;
          color: #666;
          font-size: 0.9rem;
        }
        .car-price {
          margin-bottom: 1rem;
        }
        .price {
          font-size: 1.8rem;
          font-weight: bold;
          color: #e63946;
        }
        .per-day {
          color: #666;
        }
        .card-buttons {
          display: flex;
          gap: 0.5rem;
        }
        .btn-details, .btn-book {
          flex: 1;
          text-align: center;
          padding: 10px;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 600;
          transition: all 0.3s;
        }
        .btn-details {
          background: #f0f0f0;
          color: #333;
        }
        .btn-details:hover {
          background: #e0e0e0;
        }
        .btn-book {
          background: #e63946;
          color: white;
        }
        .btn-book:hover {
          background: #c1121f;
        }
      `}</style>
    </div>
  );
};

export default CarCard;