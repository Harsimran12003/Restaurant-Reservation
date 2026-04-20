import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TableCard from '../components/TableCard.jsx';
import api from '../services/api';
import './Tables.css';

const Tables = () => {
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const fetchTables = async () => {
      try {
        const { data } = await api.get('/tables');
        setTables(data);
      } catch (err) {
        setError('Failed to load tables. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTables();
  }, []);

  const filteredTables = tables.filter(table => {
    const status = table.isAvailable ? 'Available' : 'Reserved';
    if (filter === 'All') return true;
    return status === filter;
  });

  if (loading) {
    return (
      <div className="tables-page" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <h2>Loading tables...</h2>
      </div>
    );
  }

  return (
    <div className="tables-page">
      <div className="tables-hero">
        <h1 className="tables-title">Explore Our Tables</h1>
        <p className="tables-subtitle">Find the perfect spot for your next unforgettable dining experience.</p>
      </div>

      <div className="tables-content">
        <div className="tables-controls">
          <div className="filter-group">
            {['All', 'Available', 'Reserved'].map(status => (
              <button 
                key={status}
                className={`filter-btn ${filter === status ? 'active' : ''}`}
                onClick={() => setFilter(status)}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {error && <p className="error-message" style={{ textAlign: 'center', color: '#ef4444' }}>{error}</p>}

        <motion.div layout className="tables-grid">
          <AnimatePresence>
            {filteredTables.map(table => (
              <motion.div
                key={table._id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <TableCard 
                  name={table.name}
                  capacity={table.capacity}
                  status={table.isAvailable ? 'Available' : 'Reserved'}
                  image={table.image}
                  description={table.location}
                />
              </motion.div>
            ))}
          </AnimatePresence>
          {filteredTables.length === 0 && !loading && (
            <p className="no-tables">No tables found for this category.</p>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Tables;
