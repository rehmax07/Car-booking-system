import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../config/firebase';
import { FaCar, FaEnvelope, FaLock } from 'react-icons/fa';

// Login page - handles user authentication
const Login = ({ setUser }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Handle login form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const userCredential = await login(email, password);
      setUser(userCredential.user);
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-left">
          <div className="login-content">
            <div className="logo">
              <FaCar className="logo-icon" />
              <span>Drive<span className="accent">Ease</span></span>
            </div>
            <h1>Welcome Back!</h1>
            <p>Login to continue booking your favorite cars</p>
            
            <form onSubmit={handleSubmit}>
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
              
              {error && <div className="error-message">{error}</div>}
              
              <button type="submit" className="login-btn" disabled={loading}>
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </form>
            
            <div className="signup-link">
              Don't have an account? <Link to="/signup">Sign Up</Link>
            </div>
          </div>
        </div>
        <div className="login-right">
          <div className="hero-text">
            <h2>Drive Your Dreams</h2>
            <p>Experience luxury and comfort with our premium fleet</p>
          </div>
        </div>
      </div>

      <style>{`
        .login-page {
          min-height: calc(100vh - 150px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        .login-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          max-width: 1000px;
          width: 100%;
          background: white;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(0,0,0,0.2);
        }
        .login-left {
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
        .login-left h1 {
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }
        .login-left p {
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
        .login-btn {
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
        .login-btn:hover {
          background: #c1121f;
        }
        .error-message {
          color: #dc3545;
          margin-bottom: 1rem;
          font-size: 0.9rem;
        }
        .signup-link {
          text-align: center;
          margin-top: 1.5rem;
          color: #666;
        }
        .signup-link a {
          color: #e63946;
          text-decoration: none;
        }
        .login-right {
          background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
          background-image: url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800');
          background-size: cover;
          background-position: center;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          color: white;
          position: relative;
        }
        .login-right::before {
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
        @media (max-width: 768px) {
          .login-container {
            grid-template-columns: 1fr;
          }
          .login-right {
            display: none;
          }
          .login-left {
            padding: 2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Login