const API_BASE = 'https://indiatravelai.onrender.com/api';

const cleanJson = (text) => {
  try {
    return JSON.parse(text.replace(/```json\n?|\n?```/g, ''));
  } catch (e) {
    console.error("Failed to parse JSON from AI response", text);
    return null;
  }
};

export const chatWithGuide = async (message, sessionId = null) => {
  const res = await fetch(`${API_BASE}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, sessionId })
  });
  return res.text();
};

export const generateStory = async (location) => {
  const res = await fetch(`${API_BASE}/story`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ location })
  });
  const text = await res.text();
  return cleanJson(text);
};

export const getEvents = async (location, month) => {
  const res = await fetch(`${API_BASE}/events`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ location, month })
  });
  const text = await res.text();
  return cleanJson(text);
};

export const buildItinerary = async (location, days, preferences) => {
  const res = await fetch(`${API_BASE}/itinerary`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ location, days, preferences })
  });
  const text = await res.text();
  return cleanJson(text);
};

export const generateImage = async (location) => {
  const res = await fetch(`${API_BASE}/image`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ location })
  });
  const data = await res.json();
  return data.imageUrl;
};
