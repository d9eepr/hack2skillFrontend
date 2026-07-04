import React, { useState } from 'react';
import { chatWithGuide, generateImage } from '../services/api';
import { Send, Bot, User, MapPin } from 'lucide-react';
import { useBackground } from '../context/BackgroundContext';

const ChatGuide = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [sceneLocation, setSceneLocation] = useState('');
  const [sessionId] = useState(() => Math.random().toString(36).substring(7));
  const [loading, setLoading] = useState(false);
  const [sceneLoading, setSceneLoading] = useState(false);
  const { setGlobalBackground } = useBackground();

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await chatWithGuide(userMsg.content, sessionId);
      setMessages(prev => [...prev, { role: 'bot', content: response }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'bot', content: 'Oops! The guide is resting. Try again.' }]);
    } finally {
      setLoading(false);
    }
  };

  const handleSetScene = async (e) => {
    e.preventDefault();
    if (!sceneLocation.trim()) return;
    setSceneLoading(true);
    try {
      const img = await generateImage(sceneLocation);
      if (img) setGlobalBackground(img);
    } catch (err) {
      console.error(err);
    } finally {
      setSceneLoading(false);
    }
  };

  return (
    <div className="glass-panel" style={{ maxWidth: '800px', margin: '0 auto', height: '80vh', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 className="page-title" style={{ fontSize: '2rem' }}>Conversational Guide</h2>
          <p className="page-subtitle">Your personal AI companion for exploring India.</p>
        </div>
        <form onSubmit={handleSetScene} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
           <div style={{ position: 'relative' }}>
             <MapPin size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }} />
             <input type="text" className="input-glass" style={{ paddingLeft: '36px', height: '40px', fontSize: '0.9rem' }} value={sceneLocation} onChange={(e) => setSceneLocation(e.target.value)} placeholder="Set scene location..." disabled={sceneLoading} />
           </div>
           <button type="submit" className="btn-primary" style={{ height: '40px', padding: '0 16px', fontSize: '0.9rem' }} disabled={sceneLoading || !sceneLocation.trim()}>
             {sceneLoading ? '...' : 'Set Scene'}
           </button>
        </form>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '16px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        {messages.length === 0 && (
            <div style={{ margin: 'auto', opacity: 0.5, textAlign: 'center' }}>
                <Bot size={48} style={{ margin: '0 auto 16px' }} />
                <p>Start chatting by saying hello!</p>
            </div>
        )}
        {messages.map((msg, idx) => (
          <div key={idx} style={{ 
            alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
            background: msg.role === 'user' ? 'var(--spice-saffron)' : 'rgba(0,0,0,0.3)',
            padding: '16px 20px',
            borderRadius: '16px',
            borderBottomRightRadius: msg.role === 'user' ? '4px' : '16px',
            borderBottomLeftRadius: msg.role === 'bot' ? '4px' : '16px',
            maxWidth: '80%',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', opacity: 0.8, fontSize: '0.9rem' }}>
                {msg.role === 'bot' ? <><Bot size={16}/> Local Guide</> : <><User size={16}/> You</>}
            </div>
            <p style={{ margin: 0, whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>{msg.content}</p>
          </div>
        ))}
        {loading && (
          <div style={{ alignSelf: 'flex-start' }}><div className="loading-spinner"></div></div>
        )}
      </div>

      <form onSubmit={handleSend} style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
        <input 
          type="text" 
          className="input-glass" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask me about traveling in India..."
          disabled={loading}
        />
        <button type="submit" className="btn-primary" disabled={loading || !input.trim()}>
          <Send size={18} /> Send
        </button>
      </form>
    </div>
  );
};

export default ChatGuide;
