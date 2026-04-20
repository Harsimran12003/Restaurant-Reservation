import { Link } from 'react-router-dom';
import './NotFound.css';

const NotFound = () => {
  return (
    <section className="rr-notfound">
      <div className="rr-notfound__card">
        <div className="rr-notfound__badge">404</div>
        <h1 className="rr-notfound__title">Page not found</h1>
        <p className="rr-notfound__text">
          The page you’re looking for doesn’t exist (or was moved). Use the button below to go back to the homepage.
        </p>
        <Link className="rr-notfound__cta" to="/">
          Go to Home
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
