import { Outlet } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import ScrollToTop from './ScrollToTop.jsx';
import './Layout.css';

const Layout = () => {
  return (
    <div className="rr-app">
      <ScrollToTop />
      <Navbar />
      <main className="rr-main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
