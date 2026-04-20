import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './TableCard.css';

const TableCard = ({ id, image, name, capacity, status, description }) => {
  const isAvailable = status === 'Available';

  return (
    <motion.div 
      className="table-card"
      whileHover={{ y: -8 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <div className="table-card-image-box">
        <img 
          src={image || 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'} 
          alt={name} 
          className="table-card-image"
        />
        <div className={`table-status-badge ${isAvailable ? 'available' : 'reserved'}`}>
          {status}
        </div>
      </div>

      <div className="table-card-content">
        <div className="table-card-header">
          <h3 className="table-card-title">{name}</h3>
          <span className="table-capacity">
            👥 {capacity} People
          </span>
        </div>
        
        <p className="table-card-desc">
          {description || 'A wonderful dining experience tailored just for you and your guests.'}
        </p>
        
        <div className="table-card-footer">
          {isAvailable ? (
            <Link to={`/reserve${id ? `?table=${id}` : ''}`} className="reserve-btn">
              Reserve Now
            </Link>
          ) : (
            <button className="reserve-btn unavailable" disabled>
              Check Alternatives
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

TableCard.defaultProps = {
  name: 'Standard Table',
  capacity: 4,
  status: 'Available',
};

export default TableCard;
