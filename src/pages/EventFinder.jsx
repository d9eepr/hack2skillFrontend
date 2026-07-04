import React, { useState } from 'react';
import { getEvents, generateImage } from '../services/api';
import { Calendar as CalendarIcon, MapPin, Search } from 'lucide-react';
import { useBackground } from '../context/BackgroundContext';

const EventFinder = () => {
  const [location, setLocation] = useState('');
  const [month, setMonth] = useState('');
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const { setGlobalBackground } = useBackground();

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!location.trim() || !month.trim()) return;
    
    setLoading(true);
    setSearched(true);
    try {
      const [data, img] = await Promise.all([
        getEvents(location, month),
        generateImage(location).catch(() => null)
      ]);
      setEvents(Array.isArray(data) ? data : (data.events || []));
      if (img) setGlobalBackground(img);
    } catch (err) {
      console.error(err);
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <div className="glass-panel" style={{ marginBottom: '32px' }}>
        <h2 className="page-title" style={{ fontSize: '2.5rem' }}>Local Event Finder</h2>
        <p className="page-subtitle">Discover authentic festivals and cultural events happening nearby.</p>
        
        <form onSubmit={handleGenerate} className="grid grid-3" style={{ alignItems: 'end' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', opacity: 0.8 }}>Destination</label>
            <div style={{ position: 'relative' }}>
              <MapPin size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }} />
              <input type="text" className="input-glass" style={{ paddingLeft: '48px' }} value={location} onChange={e => setLocation(e.target.value)} placeholder="e.g. Kerala, Goa..." disabled={loading} />
            </div>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', opacity: 0.8 }}>Month</label>
            <div style={{ position: 'relative' }}>
              <CalendarIcon size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }} />
              <select className="input-glass" style={{ paddingLeft: '48px' }} value={month} onChange={e => setMonth(e.target.value)} disabled={loading}>
                <option value="" disabled>Select a month</option>
                {['January','February','March','April','May','June','July','August','September','October','November','December'].map(m => (
                  <option key={m} value={m} style={{ color: 'black' }}>{m}</option>
                ))}
              </select>
            </div>
          </div>
          <button type="submit" className="btn-primary" disabled={loading || !location || !month} style={{ height: '52px' }}>
            {loading ? <div className="loading-spinner" /> : <><Search size={18} /> Find Events</>}
          </button>
        </form>
      </div>

      <div className="grid grid-2">
        {events.map((event, idx) => (
          <div key={idx} className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h3 style={{ color: 'var(--spice-turmeric)', fontSize: '1.4rem' }}>{event.name}</h3>
            <div style={{ display: 'inline-block', background: 'rgba(0,0,0,0.3)', padding: '6px 12px', borderRadius: '16px', fontSize: '0.9rem', width: 'fit-content', border: '1px solid rgba(255,255,255,0.2)' }}>
              {event.dates}
            </div>
            <p style={{ lineHeight: 1.6 }}>{event.description}</p>
            <div style={{ marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
              <strong style={{ color: '#00bfa5' }}>Cultural Significance:</strong> {event.culturalSignificance}
            </div>
          </div>
        ))}
        {!loading && searched && events.length === 0 && (
           <p style={{ textAlign: 'center', gridColumn: '1 / -1', padding: '40px', background: 'rgba(0,0,0,0.2)', borderRadius: '12px' }}>No events found. Try another destination or month.</p>
        )}
      </div>
    </div>
  );
};

export default EventFinder;
