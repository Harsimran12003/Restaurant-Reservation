import { motion, AnimatePresence } from 'framer-motion';
import { FaExclamationCircle } from 'react-icons/fa';

const ErrorAlert = ({ message, onClose }) => {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="error-alert-glass"
          style={{
            display: 'flex',
            alignItems: 'center',
            padding: '1rem',
            marginBottom: '1.5rem',
            background: 'rgba(239, 68, 68, 0.1)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(239, 68, 68, 0.2)',
            borderRadius: '12px',
            color: '#ef4444',
            fontSize: '0.95rem',
            boxShadow: '0 4px 12px rgba(239, 68, 68, 0.1)',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Animated background pulse */}
          <motion.div 
            className="alert-pulse"
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(90deg, transparent, rgba(239, 68, 68, 0.05), transparent)',
              zIndex: 0
            }}
          />

          <div style={{ marginRight: '0.75rem', fontSize: '1.2rem', display: 'flex', zIndex: 1 }}>
            <FaExclamationCircle />
          </div>
          <div style={{ flex: 1, zIndex: 1, fontWeight: '500' }}>
            {message}
          </div>
          {onClose && (
            <button 
              onClick={onClose}
              style={{
                background: 'none',
                border: 'none',
                color: 'inherit',
                cursor: 'pointer',
                fontSize: '1.2rem',
                padding: '0 0.5rem',
                display: 'flex',
                zIndex: 1
              }}
            >
              &times;
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ErrorAlert;
