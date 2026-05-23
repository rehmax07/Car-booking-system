import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import BookingForm from '../components/BookingForm';
import { carsData } from '../data/CarsData';

// Booking page - handles car booking process
const Booking = ({ user }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [car, setCar] = useState(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingDetails, setBookingDetails] = useState(null);

  // Get car ID from URL query parameter
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const carId = params.get('car');
    
    if (carId) {
      const selectedCar = carsData.find(c => c.id === parseInt(carId));
      if (selectedCar) {
        setCar(selectedCar);
      } else {
        navigate('/cars');
      }
    } else {
      navigate('/cars');
    }
  }, [location, navigate]);

  // Handle successful booking
  const handleBookingSuccess = (booking) => {
    setBookingSuccess(true);
    setBookingDetails(booking);
  };

  // If user is not logged in, show login prompt
  if (!user && !bookingSuccess) {
    return (
      <div className="booking-prompt">
        <div className="prompt-card">
          <h2>Login Required</h2>
          <p>Please login or create an account to book a car.</p>
          <div className="prompt-buttons">
            <button onClick={() => navigate('/login')} className="btn btn-primary">
              Login
            </button>
            <button onClick={() => navigate('/signup')} className="btn btn-outline">
              Sign Up
            </button>
          </div>
        </div>
        <style>{`
          .booking-prompt {
            min-height: 60vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 2rem;
          }
          .prompt-card {
            text-align: center;
            background: white;
            padding: 3rem;
            border-radius: 20px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          }
          .prompt-buttons {
            display: flex;
            gap: 1rem;
            justify-content: center;
            margin-top: 2rem;
          }
        `}</style>
      </div>
    );
  }

  // Show booking success message
  if (bookingSuccess && bookingDetails) {
    return (
      <div className="booking-success">
        <div className="success-card">
          <div className="success-icon">✓</div>
          <h2>Booking Confirmed!</h2>
          <p>Thank you for choosing DriveEase</p>
          <div className="booking-summary">
            <h3>Booking Details</h3>
            <p><strong>Car:</strong> {bookingDetails.carName}</p>
            <p><strong>Pickup Date:</strong> {bookingDetails.pickupDate}</p>
            <p><strong>Return Date:</strong> {bookingDetails.returnDate}</p>
            <p><strong>Location:</strong> {bookingDetails.pickupLocation}</p>
          </div>
          <button onClick={() => navigate('/')} className="btn btn-primary">
            Back to Home
          </button>
        </div>
        <style jsx>{`
          .booking-success {
            min-height: 70vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 2rem;
          }
          .success-card {
            text-align: center;
            background: white;
            padding: 3rem;
            border-radius: 20px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            max-width: 500px;
          }
          .success-icon {
            width: 80px;
            height: 80px;
            background: #28a745;
            color: white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 3rem;
            margin: 0 auto 1.5rem;
          }
          .booking-summary {
            text-align: left;
            background: #f8f9fa;
            padding: 1.5rem;
            border-radius: 10px;
            margin: 1.5rem 0;
          }
          .booking-summary p {
            margin-bottom: 0.5rem;
          }
        `}</style>
      </div>
    );
  }

  // Show booking form
  return car ? (
    <div className="booking-page">
      <div className="container">
        <BookingForm 
          car={car} 
          user={user} 
          onBookingSuccess={handleBookingSuccess} 
        />
      </div>
    </div>
  ) : (
    <div className="loading">Loading...</div>
  );
};

export default Booking;