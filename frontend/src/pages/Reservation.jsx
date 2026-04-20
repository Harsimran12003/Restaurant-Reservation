import { useState, useEffect } from 'react';
import TableCard from '../components/TableCard.jsx';
import { motion } from 'framer-motion';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import './Reservation.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }
};

const Reservation = () => {
  const location = useLocation();
  const searchData = location.state || {};

  const [date, setDate] = useState(searchData.searchDate || '');
  const [time, setTime] = useState(searchData.searchTime || '');
  const [guests, setGuests] = useState(searchData.searchGuests || 2);
  const [tableId, setTableId] = useState('');
  const [tables, setTables] = useState([]);
  const [myReservations, setMyReservations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchingMy, setFetchingMy] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const { user } = useAuth();
  const navigate = useNavigate();

  const fetchTables = async () => {
    try {
      const { data } = await api.get('/tables');
      setTables(data);
    } catch (err) {
      console.error('Failed to fetch tables', err);
    }
  };

  const fetchMyReservations = async () => {
    if (!user || !user.token) return;
    
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const { data } = await api.get('/reservations/myreservations', config);
      setMyReservations(data);
    } catch (err) {
      console.error('Failed to fetch my reservations', err);
    } finally {
      setFetchingMy(false);
    }
  };

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    fetchTables();
    fetchMyReservations();
  }, [user, navigate]);

  const selectedTable = tables.find(t => t._id === tableId);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!tableId) {
      setError('Please select a table');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      await api.post('/reservations', {
        table: tableId,
        date,
        timeSlot: time,
        guests
      }, config);

      setSuccess('Reservation created successfully!');
      setTimeout(() => navigate('/Tables'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create reservation');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.section 
      className="rr-page rr-reserve"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants} className="rr-reserve__head">
        <div>
          <h1 className="rr-reserve__title">Book a Table</h1>
          <p className="rr-reserve__subtitle">
            Select your date, time and guests — then choose a table.
          </p>
        </div>
      </motion.div>

      <motion.div variants={containerVariants} className="rr-reserve__layout">
        <motion.div variants={itemVariants} className="rr-reserve__form rr-card">
          <h2 className="rr-reserve__formTitle">Reservation details</h2>
          
          {error && <p style={{ color: '#ef4444', marginBottom: '1rem' }}>{error}</p>}
          {success && <p style={{ color: '#10b981', marginBottom: '1rem' }}>{success}</p>}

          <form onSubmit={handleSubmit} className="rr-reserve__fields">
            <div className="rr-reserve__field">
              <label className="rr-reserve__label" htmlFor="date">
                Date
              </label>
              <input 
                id="date" 
                className="rr-input" 
                type="date" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>
            <div className="rr-reserve__field">
              <label className="rr-reserve__label" htmlFor="time">
                Time (e.g., 18:00)
              </label>
              <input 
                id="time" 
                className="rr-input" 
                type="text" 
                placeholder="19:00"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
              />
            </div>
            <div className="rr-reserve__field">
              <label className="rr-reserve__label" htmlFor="guests">
                Guests
              </label>
              <input 
                id="guests" 
                className="rr-input" 
                type="number" 
                min="1" 
                max="12" 
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                required
              />
            </div>
            
            <div className="rr-reserve__field">
              <label className="rr-reserve__label">Selected Table: <span style={{ color: '#6366f1', fontWeight: 'bold' }}>{selectedTable ? selectedTable.name : 'None'}</span></label>
            </div>

            <motion.button 
              type="submit" 
              className="rr-btn rr-btn--primary rr-reserve__submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={loading}
            >
              {loading ? 'Processing...' : 'Confirm Reservation'}
            </motion.button>
          </form>
        </motion.div>

        <motion.div variants={containerVariants}>
          <motion.div variants={itemVariants} className="rr-reserve__sectionHead">
            <h2 className="rr-reserve__sectionTitle">Available tables</h2>
            <p className="rr-reserve__sectionText">Click a table to select it for your reservation.</p>
          </motion.div>

          <motion.div variants={containerVariants} className="rr-reserve__grid">
            {tables.map(table => (
              <div 
                key={table._id} 
                onClick={() => setTableId(table._id)}
                style={{ cursor: 'pointer', border: tableId === table._id ? '2px solid #6366f1' : 'none', borderRadius: '12px' }}
              >
                <TableCard 
                  name={table.name} 
                  capacity={table.capacity} 
                  status={table.isAvailable ? 'Available' : 'Reserved'} 
                  image={table.image}
                  description={table.location}
                />
              </div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
      {/* My Reservations Section */}
      <motion.div variants={itemVariants} className="my-reservations-section">
        <h2 className="rr-reserve__title">My Reservations</h2>
        {fetchingMy ? (
          <p>Loading your reservations...</p>
        ) : myReservations.length === 0 ? (
          <div className="no-reservations-card">
            <p>You have no active reservations yet.</p>
            <Link to="/tables" className="btn btn-primary">Find a Table</Link>
          </div>
        ) : (
          <div className="reservations-list">
            {myReservations.map((res) => (
              <motion.div 
                key={res._id} 
                className="reservation-item-card"
                whileHover={{ scale: 1.01 }}
              >
                <div className="res-card-info">
                  <div className="res-table-name">
                    {res.table?.name || 'Unknown Table'}
                  </div>
                  <div className="res-details">
                    <span>📅 {new Date(res.date).toLocaleDateString()}</span>
                    <span>⏰ {res.timeSlot}</span>
                    <span>👥 {res.guests} People</span>
                  </div>
                </div>
                <div className="res-status-group">
                  <span className={`status-badge ${res.status}`}>
                    {res.status}
                  </span>
                  {res.status !== 'cancelled' && (
                    <button 
                      className="cancel-btn-small"
                      onClick={async () => {
                        if(window.confirm('Are you sure you want to cancel this reservation?')) {
                          try {
                            const config = { headers: { Authorization: `Bearer ${user.token}` } };
                            await api.put(`/reservations/${res._id}/status`, { status: 'cancelled' }, config);
                            fetchMyReservations();
                          } catch (err) {
                            alert('Failed to cancel reservation');
                          }
                        }
                      }}
                    >
                      Cancel
                    </button>
                  )}
                  {(!res.table || res.status === 'cancelled') && (
                    <button 
                      className="delete-btn-small"
                      style={{ color: '#9ca3af', border: '1px solid #e5e7eb', marginLeft: '0.5rem' }}
                      onClick={async () => {
                        if(window.confirm('Permanently remove this reservation record?')) {
                          try {
                            const config = { headers: { Authorization: `Bearer ${user.token}` } };
                            await api.delete(`/reservations/${res._id}`, config);
                            fetchMyReservations();
                          } catch (err) {
                            alert('Failed to delete reservation');
                          }
                        }
                      }}
                    >
                      🗑️
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </motion.section>
  );
};

export default Reservation;
