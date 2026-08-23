import React, { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { SocketContext } from '../context/SocketContext';
import { CarFront, LogOut, User, Menu, X } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { unreadCount } = useContext(SocketContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  const NavLinks = () => (
    <>
      <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`} onClick={() => setMobileOpen(false)}>Home</Link>

      {user ? (
        <>
          <Link to="/dashboard" className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`} onClick={() => setMobileOpen(false)}>Dashboard</Link>
          <Link to="/listings" className={`nav-link ${isActive('/listings') ? 'active' : ''}`} onClick={() => setMobileOpen(false)}>Listings</Link>
          <Link to="/messages" className={`nav-link ${isActive('/messages') ? 'active' : ''}`} onClick={() => setMobileOpen(false)}>
            Messages {unreadCount > 0 && <span style={{ background: '#ef4444', color: '#fff', borderRadius: '12px', padding: '0.1rem 0.4rem', fontSize: '0.75rem', marginLeft: '0.25rem', fontWeight: 'bold' }}>{unreadCount}</span>}
          </Link>
          <Link to="/dashboard" className="nav-user" onClick={() => setMobileOpen(false)}>
            <User size={16} />
            {user.name}
          </Link>
          <button className="btn btn-ghost btn-sm" onClick={handleLogout}>
            <LogOut size={16} /> Logout
          </button>
        </>
      ) : (
        <>
          <Link to="/about" className={`nav-link ${isActive('/about') ? 'active' : ''}`} onClick={() => setMobileOpen(false)}>About</Link>
          <Link to="/contact" className={`nav-link ${isActive('/contact') ? 'active' : ''}`} onClick={() => setMobileOpen(false)}>Contact</Link>
          <Link to="/login" onClick={() => setMobileOpen(false)}>
            <button className="btn btn-primary btn-sm">Login / Sign Up</button>
          </Link>
        </>
      )}
    </>
  );

  return (
    <header className="navbar">
      <div className="container">
        <Link to="/" className="navbar-logo">
          <CarFront size={26} />
          AutoMarket
        </Link>

        <nav className="navbar-links">
          <NavLinks />
        </nav>

        <button className="menu-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        <NavLinks />
      </div>
    </header>
  );
};

export default Navbar;
