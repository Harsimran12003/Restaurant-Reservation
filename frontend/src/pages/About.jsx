import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-overlay"></div>
        <motion.div 
          className="about-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <span className="about-badge">Our Story</span>
          <h1 className="about-title">A Journey of Taste and Tradition</h1>
          <p className="about-subtitle">
            From humble beginnings to a premier dining destination, DineEase brings exceptional culinary experiences to your table.
          </p>
        </motion.div>
      </section>

      {/* Mission Section */}
      <section className="about-mission">
        <div className="mission-container">
          <motion.div 
            className="mission-text"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-heading">Our Mission</h2>
            <p className="section-paragraph">
              At DineEase, we believe that food is more than sustenance—it is an experience that brings people together. Our mission is to craft unforgettable moments through innovative menus, locally sourced ingredients, and warm, welcoming hospitality.
            </p>
            <p className="section-paragraph">
              Every dish we serve is a testament to our dedication to quality, flavor, and creativity. We invite you to join us and discover why dining with us is always a special occasion.
            </p>
            <Link to="/tables" className="btn btn-outline dark-btn">
              Explore Our Tables
            </Link>
          </motion.div>
          <motion.div 
            className="mission-image-wrapper"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img 
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Restaurant Interior" 
              className="mission-image"
            />
          </motion.div>
        </div>
      </section>

      {/* Culinary Team Section */}
      <section className="about-team">
        <div className="team-container">
          <motion.div 
            className="team-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-heading">Meet the Culinary Artists</h2>
            <p className="section-paragraph team-intro">
              The heart of our restaurant is our incredibly talented team. Led by our executive chef, they work tirelessly to bring our culinary vision to life.
            </p>
          </motion.div>

          <div className="team-grid">
            <motion.div 
              className="team-member"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="member-image-frame">
                <img src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Chef Marcus" className="member-image" />
              </div>
              <h3 className="member-name">Marcus Reed</h3>
              <p className="member-role">Executive Chef</p>
            </motion.div>

            <motion.div 
              className="team-member"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="member-image-frame">
                <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Chef Elena" className="member-image" />
              </div>
              <h3 className="member-name">Elena Rossi</h3>
              <p className="member-role">Head Pastry Chef</p>
            </motion.div>

            <motion.div 
              className="team-member"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="member-image-frame">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Manager David" className="member-image" />
              </div>
              <h3 className="member-name">David Chen</h3>
              <p className="member-role">Restaurant Manager</p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
