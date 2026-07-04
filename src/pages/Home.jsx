import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, BookOpen, Calendar, Map } from 'lucide-react';

const Home = () => {
  return (
    <div className="glass-panel" style={{ textAlign: 'center', padding: '60px 24px' }}>
      <h1 className="page-title" style={{ fontSize: '4rem', marginBottom: '16px' }}>Discover Incredible India</h1>
      <p className="page-subtitle" style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 40px' }}>
        Uncover hidden gems, immerse yourself in ancient heritage, and experience authentic local culture powered by Generative AI.
      </p>
      
      <div className="grid grid-2" style={{ marginTop: '40px' }}>
        <Link to="/chat" style={{ textDecoration: 'none' }}>
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', height: '100%' }}>
            <MessageSquare size={48} color="var(--spice-saffron)" />
            <h3 style={{ color: 'white' }}>Conversational Guide</h3>
            <p style={{ color: 'rgba(255,255,255,0.7)', textAlign: 'center' }}>Chat with our AI guide to find your perfect destination.</p>
          </div>
        </Link>
        <Link to="/story" style={{ textDecoration: 'none' }}>
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', height: '100%' }}>
            <BookOpen size={48} color="var(--spice-turmeric)" />
            <h3 style={{ color: 'white' }}>Heritage Stories</h3>
            <p style={{ color: 'rgba(255,255,255,0.7)', textAlign: 'center' }}>Generate immersive historical narratives of any location.</p>
          </div>
        </Link>
        <Link to="/events" style={{ textDecoration: 'none' }}>
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', height: '100%' }}>
            <Calendar size={48} color="#00bfa5" />
            <h3 style={{ color: 'white' }}>Local Events</h3>
            <p style={{ color: 'rgba(255,255,255,0.7)', textAlign: 'center' }}>Discover authentic festivals and cultural events happening nearby.</p>
          </div>
        </Link>
        <Link to="/itinerary" style={{ textDecoration: 'none' }}>
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', height: '100%' }}>
            <Map size={48} color="#64b5f6" />
            <h3 style={{ color: 'white' }}>Itinerary Planner</h3>
            <p style={{ color: 'rgba(255,255,255,0.7)', textAlign: 'center' }}>Build a day-by-day travel plan customized to your preferences.</p>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Home;
