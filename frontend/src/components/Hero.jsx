import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState('2');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate('/reserve', { 
      state: { 
        searchDate: date, 
        searchTime: time, 
        searchGuests: guests 
      } 
    });
  };

  return (
    <section className="dineease-hero">
      <div className="hero-overlay"></div>

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <span className="hero-badge">Experience the Best</span>
        <h1 className="hero-title">
          Reserve Your <span className="text-gradient">Perfect Dining</span> Experience
        </h1>
        <p className="hero-subtitle">
          Book tables at your favorite restaurant easily and instantly. Choose your perfect spot and enjoy a seamless dining experience.
        </p>

        {/* Hero Actions */}
        <div className="hero-actions">
          <Link to="/reserve" className="btn btn-primary-lg">
            Book Now
          </Link>
          <Link to="/tables" className="btn btn-secondary-lg">
            Explore Tables
          </Link>
        </div>

        {/* Quick Search Bar */}
        <motion.div 
          className="hero-search-bar"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
        >
          <form className="search-form" onSubmit={handleSearch}>
            <div className="form-group">
              <label>Date</label>
              <input 
                type="date" 
                className="search-input" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div className="form-divider"></div>
            <div className="form-group">
              <label>Time</label>
              <input 
                type="time" 
                className="search-input" 
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
            </div>
            <div className="form-divider"></div>
            <div className="form-group">
              <label>Guests</label>
              <select 
                className="search-input"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
              >
                <option value="1">1 Person</option>
                <option value="2">2 People</option>
                <option value="3">3 People</option>
                <option value="4">4 People</option>
                <option value="5">5+ People</option>
              </select>
            </div>
            <button type="submit" className="search-submit-btn">
              Find Table
            </button>
          </form>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
