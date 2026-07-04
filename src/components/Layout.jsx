import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Compass, MessageSquare, BookOpen, Calendar, Map } from 'lucide-react';
import { useBackground } from '../context/BackgroundContext';

const Layout = ({ children }) => {
  const location = useLocation();
  const path = location.pathname;
  const { globalBackground } = useBackground();

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      {globalBackground && (
        <div 
          style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: -1,
            backgroundImage: `url(${globalBackground})`,
            backgroundSize: 'cover', backgroundPosition: 'center',
            transition: 'background-image 1s ease-in-out',
            opacity: 0.4
          }}
        />
      )}
      <nav className="navbar">
        <Link to="/" className="logo" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Compass size={28} color="var(--spice-saffron)" /> indTravelAI
        </Link>
        <div className="nav-links">
          <Link to="/chat" className={`nav-link ${path === '/chat' ? 'active' : ''}`}>
            <MessageSquare size={18} /> Chat Guide
          </Link>
          <Link to="/story" className={`nav-link ${path === '/story' ? 'active' : ''}`}>
            <BookOpen size={18} /> Heritage Stories
          </Link>
          <Link to="/events" className={`nav-link ${path === '/events' ? 'active' : ''}`}>
            <Calendar size={18} /> Local Events
          </Link>
          <Link to="/itinerary" className={`nav-link ${path === '/itinerary' ? 'active' : ''}`}>
            <Map size={18} /> Itinerary Planner
          </Link>
        </div>
      </nav>
      <main className="container">
        {children}
      </main>
    </div>
  );
};

export default Layout;
