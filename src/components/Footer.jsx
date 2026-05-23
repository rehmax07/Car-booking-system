import React from 'react';
import { Link } from 'react-router-dom';
import { FaCar, FaFacebook, FaTwitter, FaInstagram, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <div className="footer-logo">
            <FaCar className="logo-icon" />
            <span>Drive<span className="logo-accent">Ease</span></span>
          </div>
          <p>Your trusted partner for premium car rentals. Experience luxury and comfort on every journey.</p>
          <div className="social-icons">
            <a href="#"><FaFacebook /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaInstagram /></a>
          </div>
        </div>
        
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/cars">Cars</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Contact Info</h4>
          <ul>
            <li><FaMapMarkerAlt />  near KFC , kharian cantt</li>
            <li><FaMapMarkerAlt />  near Mall of Gujranwala </li>
            <li><FaPhone /> 03007990868</li>
            <li><FaPhone /> 03457968708</li>
            <li><FaEnvelope /> info@driveease.com</li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Newsletter</h4>
          <p>Subscribe for exclusive offers</p>
          <div className="newsletter">
            <input type="email" placeholder="Your email" />
            <button>Subscribe</button>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 DriveEase. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;