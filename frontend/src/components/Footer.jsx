import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer-area">
      <div className="footer-top">
        <div className="footer-container">
          
          {/* Brand & Description */}
          <div className="footer-col brand-col">
            <Link to="/" className="footer-logo">
              Dine<span className="logo-accent">Ease</span>
            </Link>
            <p className="footer-desc">
              Experience culinary excellence in every bite. We blend traditional flavors with modern gastronomy to create unforgettable dining memories.
            </p>
            <div className="footer-social">
              <a href="#" aria-label="Facebook"><FaFacebookF /></a>
              <a href="#" aria-label="Twitter"><FaTwitter /></a>
              <a href="#" aria-label="Instagram"><FaInstagram /></a>
              <a href="#" aria-label="LinkedIn"><FaLinkedinIn /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col links-col">
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/tables">Our Tables</Link></li>
              <li><Link to="/reserve">Reservations</Link></li>
            </ul>
          </div>

          {/* Support / Help */}
          <div className="footer-col links-col">
            <h3 className="footer-heading">Help & Support</h3>
            <ul className="footer-links">
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/login">Account Login</Link></li>
              <li><Link to="/register">Create Account</Link></li>
              <li><Link to="#">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Contact Info & Hours */}
          <div className="footer-col contact-col">
            <h3 className="footer-heading">Visit Us</h3>
            <ul className="footer-contact-info">
              <li>
                <FaMapMarkerAlt className="contact-icon" />
                <span>123 Culinary Blvd, Food City, FC 90210</span>
              </li>
              <li>
                <FaPhoneAlt className="contact-icon" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li>
                <FaEnvelope className="contact-icon" />
                <span>hello@dineease.com</span>
              </li>
            </ul>
            <div className="footer-hours">
              <h4>Opening Hours</h4>
              <p>Mon - Fri: 11:00 AM - 10:00 PM</p>
              <p>Sat - Sun: 10:00 AM - 11:30 PM</p>
            </div>
          </div>

        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-container bottom-container">
          <p className="copyright">
            &copy; {year} DineEase Restaurant Reservations. All rights reserved.
          </p>
          <div className="bottom-links">
            <Link to="#">Terms of Service</Link>
            <Link to="#">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
