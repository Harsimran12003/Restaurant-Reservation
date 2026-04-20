import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaWhatsapp } from 'react-icons/fa';
import api from '../services/api';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await api.post('/contact', formData);
      setSuccess('Thank you for contacting us! We will get back to you shortly.');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSuccess(''), 5000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // WhatsApp configuration
  const phoneNumber = "15551234567"; // Replace with actual number
  const whatsappMessage = "Hello DineEase! I have an inquiry.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero-overlay"></div>
        <motion.div 
          className="contact-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <span className="contact-badge">Get in Touch</span>
          <h1 className="contact-title">Contact Us</h1>
          <p className="contact-subtitle">
            We'd love to hear from you. Whether you have a question about our menu, reservations, or anything else, our team is ready to answer all your questions.
          </p>
        </motion.div>
      </section>

      {/* Main Content */}
      <section className="contact-main">
        <div className="contact-container">
          
          {/* Contact Information */}
          <motion.div 
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-heading">Contact Information</h2>
            <p className="info-text">Fill out the form and our team will get back to you within 24 hours.</p>
            
            <div className="info-items">
              <div className="info-item">
                <div className="icon-wrapper"><FaPhoneAlt /></div>
                <div>
                  <h3>Phone</h3>
                  <p>+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="info-item">
                <div className="icon-wrapper"><FaEnvelope /></div>
                <div>
                  <h3>Email</h3>
                  <p>hello@dineease.com</p>
                </div>
              </div>
              <div className="info-item">
                <div className="icon-wrapper"><FaMapMarkerAlt /></div>
                <div>
                  <h3>Location</h3>
                  <p>123 Culinary Boulevard, Food City, FC 90210</p>
                </div>
              </div>
            </div>

            {/* WhatsApp Integration Block */}
            <div className="whatsapp-integration">
              <div className="whatsapp-card">
                <div className="whatsapp-icon-wrapper">
                  <FaWhatsapp className="whatsapp-icon" />
                </div>
                <div className="whatsapp-content">
                  <h3>Chat with us on WhatsApp</h3>
                  <p>Need a quick response? Message us directly.</p>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                    Start Chat
                  </a>
                </div>
              </div>
            </div>
            
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            className="contact-form-wrapper"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form className="contact-form" onSubmit={handleSubmit}>
              <h2 className="form-heading">Send us a Message</h2>
              
              {success && <div className="contact-success-msg">{success}</div>}
              {error && <div className="contact-error-msg">{error}</div>}
              
              <div className="input-group">
                <label htmlFor="name">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  placeholder="John Doe" 
                  value={formData.name}
                  onChange={handleChange}
                  required 
                  disabled={loading}
                />
              </div>

              <div className="input-group">
                <label htmlFor="email">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  placeholder="john@example.com" 
                  value={formData.email}
                  onChange={handleChange}
                  required 
                  disabled={loading}
                />
              </div>

              <div className="input-group">
                <label htmlFor="subject">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  name="subject" 
                  placeholder="How can we help?" 
                  value={formData.subject}
                  onChange={handleChange}
                  required 
                  disabled={loading}
                />
              </div>

              <div className="input-group">
                <label htmlFor="message">Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows="5" 
                  placeholder="Your message here..." 
                  value={formData.message}
                  onChange={handleChange}
                  required 
                  disabled={loading}
                ></textarea>
              </div>

              <button type="submit" className="btn btn-filled form-submit-btn" disabled={loading}>
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </motion.div>

        </div>
      </section>

      {/* Map Section (Optional visual) */}
      <section className="contact-map-section">
        <div className="map-view">
          {/* Typically an iframe of Google Maps would go here */}
          <div className="map-overlay">
            <h3>Visit Our Restaurant</h3>
            <p>We look forward to hosting you!</p>
          </div>
          <img 
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" 
            alt="Map location" 
            className="map-image" 
          />
        </div>
      </section>

      {/* Floating WhatsApp Button (Global to page) */}
      <a 
        href={whatsappUrl} 
        target="_blank" 
        rel="noopener noreferrer" 
        className="floating-whatsapp-btn"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp />
      </a>
    </div>
  );
};

export default Contact;
