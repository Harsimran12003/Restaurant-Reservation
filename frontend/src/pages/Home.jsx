import { useState, useEffect } from 'react';
import Hero from '../components/Hero.jsx';
import TableCard from '../components/TableCard.jsx';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../services/api';
import './Home.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
};

const Home = () => {
  const [featuredTables, setFeaturedTables] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await api.get('/tables');
        // Just take the first 3 tables as featured
        setFeaturedTables(data.slice(0, 3));
      } catch (err) {
        console.error('Failed to fetch featured tables', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <motion.section 
      className="rr-page rr-home"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <Hero />
      <motion.div variants={itemVariants} className="rr-home__sectionHead">
        <h2 className="rr-home__sectionTitle">Featured Tables</h2>
        <p className="rr-home__sectionText">Discover our most popular dining spots.</p>
      </motion.div>

      <motion.div variants={containerVariants} className="rr-home__grid">
        {loading ? (
          <div style={{ textAlign: 'center', gridColumn: '1 / -1' }}>
            <p>Loading featured tables...</p>
          </div>
        ) : featuredTables.length > 0 ? (
          featuredTables.map(table => (
            <TableCard 
              key={table._id}
              id={table._id}
              name={table.name} 
              capacity={table.capacity} 
              status={table.isAvailable ? 'Available' : 'Reserved'} 
              image={table.image || 'https://images.unsplash.com/photo-1544148103-0773bf10d330?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'}
              description={table.location || 'A beautiful spot in our restaurant.'}
            />
          ))
        ) : (
          <div style={{ textAlign: 'center', gridColumn: '1 / -1' }}>
            <p>No tables found. Please check back later.</p>
          </div>
        )}
      </motion.div>

      <motion.div variants={itemVariants} style={{ textAlign: 'center', marginTop: '2.5rem' }}>
        <Link className="rr-btn rr-btn--dark" to="/tables" style={{ padding: '0.8rem 2rem', fontSize: '1.05rem' }}>
          View All Tables
        </Link>
      </motion.div>
    </motion.section>
  );
};

export default Home;
