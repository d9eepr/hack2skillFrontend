import React, { useState } from 'react';
import { buildItinerary, generateImage } from '../services/api';
import { Map, Clock, Heart, Search, CheckCircle } from 'lucide-react';
import { useBackground } from '../context/BackgroundContext';

const ItineraryBuilder = () => {
  const [location, setLocation] = useState('');
  const [days, setDays] = useState('3');
  const [preferences, setPreferences] = useState('');
  const [itinerary, setItinerary] = useState(null);
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const { setGlobalBackground } = useBackground();

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!location.trim()) return;
    
    setLoading(true);
    setImageUrl(null);
    try {
      const [data, img] = await Promise.all([
        buildItinerary(location, days, preferences),
        generateImage(location).catch(() => null)
      ]);
      setItinerary(data);
      setImageUrl(img);
      if (img) setGlobalBackground(img);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <div className="glass-panel" style={{ marginBottom: '32px' }}>
        <h2 className="page-title" style={{ fontSize: '2.5rem' }}>Itinerary Planner</h2>
        <p className="page-subtitle">Build a custom day-by-day travel plan tailored to your preferences.</p>
        
        <form onSubmit={handleGenerate} className="grid grid-2">
          <div>
            <label style={{ display: 'block', marginBottom: '8px', opacity: 0.8, fontWeight: 600 }}>Destination</label>
            <div style={{ position: 'relative' }}>
              <Map size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }} />
              <input type="text" className="input-glass" style={{ paddingLeft: '48px' }} value={location} onChange={e => setLocation(e.target.value)} placeholder="e.g. Rajasthan, Kerala..." disabled={loading} />
            </div>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', opacity: 0.8, fontWeight: 600 }}>Duration (Days)</label>
            <div style={{ position: 'relative' }}>
              <Clock size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }} />
              <input type="number" min="1" max="14" className="input-glass" style={{ paddingLeft: '48px' }} value={days} onChange={e => setDays(e.target.value)} disabled={loading} />
            </div>
          </div>
          <div style={{ gridColumn: '1 / -1' }}>
            <label style={{ display: 'block', marginBottom: '8px', opacity: 0.8, fontWeight: 600 }}>Travel Preferences</label>
            <div style={{ position: 'relative' }}>
              <Heart size={20} style={{ position: 'absolute', left: '16px', top: '16px', opacity: 0.5 }} />
              <textarea className="input-glass" style={{ paddingLeft: '48px', minHeight: '100px', resize: 'vertical' }} value={preferences} onChange={e => setPreferences(e.target.value)} placeholder="e.g. Focus on street food, temples, hidden gems, prefer less walking..." disabled={loading} />
            </div>
          </div>
          <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" className="btn-primary" disabled={loading || !location}>
              {loading ? <div className="loading-spinner" /> : <><Search size={18} /> Build Itinerary</>}
            </button>
          </div>
        </form>
      </div>

      {itinerary && itinerary.days && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {imageUrl ? (
            <div style={{ position: 'relative', width: '100%', height: '400px', borderRadius: '16px', overflow: 'hidden', boxShadow: 'var(--glass-shadow)', marginBottom: '16px' }}>
               <img src={imageUrl} alt={itinerary.destination} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
               <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(transparent, rgba(0,0,0,0.8))', padding: '40px 24px 24px' }}>
                 <h2 style={{ color: 'white', fontSize: '3rem', margin: 0, textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>{itinerary.destination}</h2>
                 <div style={{ color: 'var(--spice-saffron)', fontSize: '1.2rem', fontWeight: 600 }}>{itinerary.duration}</div>
               </div>
            </div>
          ) : (
            <>
              <h2 style={{ color: 'white', fontSize: '2.5rem', textAlign: 'center', marginBottom: '8px', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
                {itinerary.destination}
              </h2>
              <div style={{ textAlign: 'center', color: 'var(--spice-saffron)', fontSize: '1.2rem', fontWeight: 600, marginBottom: '24px' }}>
                {itinerary.duration}
              </div>
            </>
          )}
          
          {itinerary.days.map((day, dIdx) => (
            <div key={dIdx} className="glass-panel">
              <h3 style={{ fontSize: '1.8rem', color: '#64b5f6', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '16px' }}>
                Day {day.day}
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                {day.activities.map((activity, aIdx) => (
                  <div key={aIdx} style={{ display: 'flex', gap: '24px', background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '12px' }}>
                    <div style={{ minWidth: '90px', color: 'var(--spice-saffron)', fontWeight: 'bold', fontSize: '1.1rem' }}>{activity.time}</div>
                    <div>
                      <h4 style={{ fontSize: '1.3rem', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '10px', color: 'white' }}>
                        <CheckCircle size={20} color="#00bfa5" /> {activity.title}
                      </h4>
                      <p style={{ opacity: 0.8, lineHeight: 1.6, fontSize: '1.05rem' }}>{activity.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ItineraryBuilder;
