import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signup } from '../config/firebase';
import { FaCar, FaEnvelope, FaLock, FaUser } from 'react-icons/fa';

// Signup page - handles new user registration
const Signup = ({ setUser }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Handle signup form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Check if passwords match
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    // Check password length
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      const userCredential = await signup(email, password);
      setUser(userCredential.user);
      navigate('/');
    } catch (err) {
      if (err.code === 'auth/email-already-in-use') {
        setError('Email already in use');
      } else if (err.code === 'auth/invalid-email') {
        setError('Invalid email address');
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-container">
        <div className="signup-left">
          <div className="signup-content">
            <div className="logo">
              <FaCar className="logo-icon" />
              <span>Drive<span className="accent">Ease</span></span>
            </div>
            <h1>Create Account</h1>
            <p>Create your DriveEase account to book premium cars</p>
            
            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <FaUser className="input-icon" />
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                />
              </div>
              
              <div className="input-group">
                <FaEnvelope className="input-icon" />
                <input
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              
              <div className="input-group">
                <FaLock className="input-icon" />
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              
              <div className="input-group">
                <FaLock className="input-icon" />
                <input
                  type="password"
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>
              
              {error && <div className="error-message">{error}</div>}
              
              <button type="submit" className="signup-btn" disabled={loading}>
                {loading ? 'Creating Account...' : 'Create Account'}
              </button>
            </form>
            
            <div className="login-link">
              Already have an account? <Link to="/login">Login</Link>
            </div>
          </div>
        </div>
        <div className="signup-right">
          <div className="hero-text">
            <h2>Join DriveEase</h2>
            <p>Get access to exclusive deals and premium cars</p>
            <div className="benefits">
              <div className="benefit">✓ Best price guarantee</div>
              <div className="benefit">✓ 24/7 customer support</div>
              <div className="benefit">✓ Free cancellation</div>
              <div className="benefit">✓ No hidden fees</div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .signup-page {
          min-height: calc(100vh - 150px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        .signup-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          max-width: 1000px;
          width: 100%;
          background: white;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(0,0,0,0.2);
        }
        .signup-left {
          padding: 3rem;
        }
        .logo {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 1.5rem;
          font-weight: bold;
          margin-bottom: 2rem;
        }
        .logo-icon {
          color: #e63946;
        }
        .accent {
          color: #e63946;
        }
        .signup-left h1 {
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }
        .signup-left p {
          color: #666;
          margin-bottom: 2rem;
        }
        .input-group {
          position: relative;
          margin-bottom: 1rem;
        }
        .input-icon {
          position: absolute;
          left: 15px;
          top: 50%;
          transform: translateY(-50%);
          color: #999;
        }
        .input-group input {
          width: 100%;
          padding: 14px 15px 14px 45px;
          border: 1px solid #ddd;
          border-radius: 10px;
          font-size: 1rem;
        }
        .signup-btn {
          width: 100%;
          padding: 14px;
          background: #e63946;
          color: white;
          border: none;
          border-radius: 10px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.3s;
        }
        .signup-btn:hover {
          background: #c1121f;
        }
        .error-message {
          color: #dc3545;
          margin-bottom: 1rem;
          font-size: 0.9rem;
        }
        .login-link {
          text-align: center;
          margin-top: 1.5rem;
          color: #666;
        }
        .login-link a {
          color: #e63946;
          text-decoration: none;
        }
        .signup-right {
          background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
          background-image: url('https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800');
          background-size: cover;
          background-position: center;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          color: white;
          position: relative;
        }
        .signup-right::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.5);
        }
        .hero-text {
          position: relative;
          z-index: 1;
          padding: 2rem;
        }
        .hero-text h2 {
          font-size: 2rem;
          margin-bottom: 1rem;
        }
        .benefits {
          margin-top: 2rem;
          text-align: left;
        }
        .benefit {
          margin-bottom: 0.8rem;
          font-size: 0.9rem;
        }
        @media (max-width: 768px) {
          .signup-container {
            grid-template-columns: 1fr;
          }
          .signup-right {
            display: none;
          }
          .signup-left {
            padding: 2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Signup;