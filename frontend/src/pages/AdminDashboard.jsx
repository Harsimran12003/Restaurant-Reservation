import { motion } from 'framer-motion';
import './AdminDashboard.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }
};

const AdminDashboard = () => {
  return (
    <motion.section 
      className="rr-page rr-admin"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants} className="rr-admin__head rr-card">
        <div className="rr-admin__headLeft">
          <div className="rr-admin__badge">Admin</div>
          <h1 className="rr-admin__title">Dashboard</h1>
          <p className="rr-admin__subtitle">Manage tables, view reservations, and track today’s status.</p>
        </div>

        <div className="rr-admin__quick">
          <motion.div variants={itemVariants} className="rr-admin__quickItem">
            <div className="rr-admin__quickValue">12</div>
            <div className="rr-admin__quickLabel">Tables</div>
          </motion.div>
          <motion.div variants={itemVariants} className="rr-admin__quickItem">
            <div className="rr-admin__quickValue">7</div>
            <div className="rr-admin__quickLabel">Bookings</div>
          </motion.div>
          <motion.div variants={itemVariants} className="rr-admin__quickItem">
            <div className="rr-admin__quickValue">3</div>
            <div className="rr-admin__quickLabel">Pending</div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div variants={containerVariants} className="rr-admin__grid">
        <motion.div variants={itemVariants} className="rr-admin__card rr-card">
          <h2 className="rr-admin__cardTitle">Tables</h2>
          <p className="rr-admin__cardText">Add, edit, and remove restaurant tables.</p>
          <motion.button 
            type="button" 
            className="rr-btn rr-btn--dark rr-admin__cardBtn"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Manage Tables
          </motion.button>
        </motion.div>

        <motion.div variants={itemVariants} className="rr-admin__card rr-card">
          <h2 className="rr-admin__cardTitle">Reservations</h2>
          <p className="rr-admin__cardText">View and manage upcoming reservations.</p>
          <motion.button 
            type="button" 
            className="rr-btn rr-btn--primary rr-admin__cardBtn"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            View Reservations
          </motion.button>
        </motion.div>

        <motion.div variants={itemVariants} className="rr-admin__card rr-card">
          <h2 className="rr-admin__cardTitle">Reports</h2>
          <p className="rr-admin__cardText">Daily overview and analytics.</p>
          <motion.button 
            type="button" 
            className="rr-btn rr-btn--dark rr-admin__cardBtn"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Open Reports
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default AdminDashboard;

