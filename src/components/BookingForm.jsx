import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// BookingForm component - handles car booking form submission
const BookingForm = ({ car, user, onBookingSuccess }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: user?.displayName || '',
    email: user?.email || '',
    pickupDate: '',
    returnDate: '',
    pickupLocation: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Check if user is logged in
    if (!user) {
      navigate('/login');
      return;
    }

    setIsSubmitting(true);

    // Simulate booking process
    setTimeout(() => {
      // Save booking to localStorage (simulate database)
      const booking = {
        id: Date.now(),
        carId: car.id,
        carName: car.name,
        ...formData,
        bookingDate: new Date().toISOString()
      };
      
      const existingBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
      existingBookings.push(booking);
      localStorage.setItem('bookings', JSON.stringify(existingBookings));
      
      setIsSubmitting(false);
      onBookingSuccess(booking);
    }, 1000);
  };

  return (
    <div className="booking-form-container">
      <h2>Complete Your Booking</h2>
      <div className="booking-car-info">
        <img src={car.image} alt={car.name} />
        <div>
          <h3>{car.name}</h3>
          <p>${car.price}/day</p>
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className="booking-form">
        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            required
            placeholder="Enter your full name"
          />
        </div>
        
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="Enter your email"
          />
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>Pickup Date</label>
            <input
              type="date"
              name="pickupDate"
              value={formData.pickupDate}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Return Date</label>
            <input
              type="date"
              name="returnDate"
              value={formData.returnDate}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        
        <div className="form-group">
          <label>Pickup Location</label>
          <select
            name="pickupLocation"
            value={formData.pickupLocation}
            onChange={handleChange}
            required
          >
            <option value="">Select location</option>
            <option value="near KFC , kharian cantt">📍 near KFC , kharian cantt </option>
            <option value="near Mall of Gujranwala">📍 near Mall of Gujranwala</option>
            
          </select>
        </div>
        
        <button type="submit" className="btn-submit" disabled={isSubmitting}>
          {isSubmitting ? 'Processing...' : 'Confirm Booking'}
        </button>
      </form>

      <style>{`
        .booking-form-container {
          max-width: 600px;
          margin: 0 auto;
          background: white;
          border-radius: 20px;
          padding: 2rem;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }
        .booking-form-container h2 {
          text-align: center;
          margin-bottom: 1.5rem;
          color: #333;
        }
        .booking-car-info {
          display: flex;
          gap: 1rem;
          padding: 1rem;
          background: #f8f9fa;
          border-radius: 10px;
          margin-bottom: 1.5rem;
        }
        .booking-car-info img {
          width: 80px;
          height: 80px;
          object-fit: cover;
          border-radius: 10px;
        }
        .form-group {
          margin-bottom: 1rem;
        }
        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 500;
          color: #555;
        }
        .form-group input,
        .form-group select {
          width: 100%;
          padding: 12px;
          border: 1px solid #ddd;
          border-radius: 8px;
          font-size: 1rem;
        }
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }
        .btn-submit {
          width: 100%;
          padding: 14px;
          background: #e63946;
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.3s;
        }
        .btn-submit:hover {
          background: #c1121f;
        }
        @media (max-width: 768px) {
          .form-row {
            grid-template-columns: 1fr;
          }
          .booking-form-container {
            padding: 1rem;
          }
        }
      `}</style>
    </div>
  );
};

export default BookingForm;