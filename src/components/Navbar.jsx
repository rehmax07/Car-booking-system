import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaCar, FaBars, FaTimes } from 'react-icons/fa';
import { logout } from '../config/firebase';

const Navbar = ({ user, setUser }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      setUser(null);
      navigate('/');
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <FaCar className="logo-icon" />
          <span>Drive<span className="logo-accent">Ease</span></span>
        </Link>

        <div className="menu-icon" onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>

        <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
          <li><Link to="/" onClick={toggleMenu}>Home</Link></li>
          <li><Link to="/cars" onClick={toggleMenu}>Cars</Link></li>
          <li><Link to="/about" onClick={toggleMenu}>About</Link></li>
          <li><Link to="/contact" onClick={toggleMenu}>Contact</Link></li>
          
          {user ? (
            <>
              <li className="user-info">
                <span className="user-email">{user.email?.split('@')[0]}</span>
              </li>
              <li><button onClick={handleLogout} className="nav-logout-btn">Logout</button></li>
            </>
          ) : (
            <>
              <li><Link to="/login" className="nav-login-btn" onClick={toggleMenu}>Login</Link></li>
              <li><Link to="/signup" className="nav-signup-btn" onClick={toggleMenu}>Signup</Link></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;