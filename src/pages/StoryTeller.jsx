import React, { useState } from 'react';
import { generateStory, generateImage } from '../services/api';
import { Search, MapPin, History, Sparkles, BookOpen } from 'lucide-react';
import { useBackground } from '../context/BackgroundContext';

const StoryTeller = () => {
  const [location, setLocation] = useState('');
  const [story, setStory] = useState(null);
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { setGlobalBackground } = useBackground();

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!location.trim()) return;
    
    setLoading(true);
    setError(null);
    setImageUrl(null);
    try {
      const [data, img] = await Promise.all([
        generateStory(location),
        generateImage(location).catch(() => null)
      ]);
      if (data && data.title) {
        setStory(data);
        setImageUrl(img);
        if (img) setGlobalBackground(img);
      } else {
        setError("Could not generate a story for this location. Ensure the AI returns proper JSON.");
      }
    } catch (err) {
      setError("An error occurred connecting to the backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <div className="glass-panel" style={{ marginBottom: '24px' }}>
        <h2 className="page-title" style={{ fontSize: '2.5rem' }}>Heritage Storyteller</h2>
        <p className="page-subtitle">Uncover the deep history and hidden gems of any location in India.</p>
        
        <form onSubmit={handleGenerate} style={{ display: 'flex', gap: '16px' }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <MapPin size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }} />
            <input 
              type="text" 
              className="input-glass" 
              style={{ paddingLeft: '48px' }}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Hampi, Varanasi, or Jaipur..."
              disabled={loading}
            />
          </div>
          <button type="submit" className="btn-primary" disabled={loading || !location.trim()}>
            {loading ? <div className="loading-spinner" /> : <><Search size={18} /> Generate</>}
          </button>
        </form>
      </div>

      {error && <div className="glass-panel" style={{ color: 'white', background: 'var(--spice-chili)' }}>{error}</div>}

      {story && (
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '24px', animation: 'fadeIn 0.5s ease' }}>
          {imageUrl && (
            <img src={imageUrl} alt="Location" style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '12px', boxShadow: 'var(--glass-shadow)' }} />
          )}
          <h1 style={{ fontSize: '2.5rem', color: 'var(--spice-saffron)' }}>
            {typeof story.title === 'string' ? story.title : JSON.stringify(story.title)}
          </h1>
          
          <div className="glass-card">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--spice-turmeric)', marginBottom: '12px' }}>
              <History size={20} /> The Narrative
            </h3>
            <p style={{ lineHeight: 1.8, fontSize: '1.1rem' }}>
              {typeof story.narrative === 'string' ? story.narrative : JSON.stringify(story.narrative)}
            </p>
          </div>

          <div className="grid grid-2">
            <div className="glass-card" style={{ borderColor: 'var(--spice-saffron)' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--spice-saffron)', marginBottom: '12px' }}>
                <Sparkles size={20} /> Hidden Gem
              </h3>
              <p style={{ lineHeight: 1.6 }}>
                {typeof story.hiddenGem === 'string' ? story.hiddenGem : JSON.stringify(story.hiddenGem)}
              </p>
            </div>
            
            <div className="glass-card" style={{ borderColor: '#64b5f6' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64b5f6', marginBottom: '12px' }}>
                <BookOpen size={20} /> Historical Significance
              </h3>
              <p style={{ lineHeight: 1.6 }}>
                {typeof story.historicalSignificance === 'string' ? story.historicalSignificance : JSON.stringify(story.historicalSignificance)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StoryTeller;
