import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import ErrorAlert from '../components/ErrorAlert';
import './Register.css';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await register(name, email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rr-page rr-auth">
      <motion.div 
        className="rr-auth__wrap"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div className="rr-auth__card rr-card">
          <div className="rr-auth__head">
            <div className="rr-auth__badge rr-auth__badge--violet">Create account</div>
            <h1 className="rr-auth__title">Register</h1>
            <p className="rr-auth__subtitle">Create an account to book tables and manage your reservations.</p>
          </div>

          <ErrorAlert message={error} onClose={() => setError('')} />

          <form className="rr-auth__form" onSubmit={handleSubmit}>
            <div className="rr-auth__field">
              <label className="rr-auth__label" htmlFor="name">
                Name
              </label>
              <input 
                id="name" 
                className="rr-input" 
                type="text" 
                placeholder="Jane Doe" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="rr-auth__field">
              <label className="rr-auth__label" htmlFor="email">
                Email
              </label>
              <input 
                id="email" 
                className="rr-input" 
                type="email" 
                placeholder="you@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="rr-auth__field">
              <label className="rr-auth__label" htmlFor="password">
                Password
              </label>
              <input 
                id="password" 
                className="rr-input" 
                type="password" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <motion.button 
              type="submit" 
              className="rr-btn rr-btn--primary rr-auth__submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={loading}
            >
              {loading ? 'Creating account...' : 'Register'}
            </motion.button>
          </form>

          <div className="rr-auth__foot">
            <span className="rr-auth__muted">Already have an account?</span>{' '}
            <Link className="rr-auth__link" to="/login">
              Login
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Register;
