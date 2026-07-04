import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import ChatGuide from './pages/ChatGuide';
import StoryTeller from './pages/StoryTeller';
import EventFinder from './pages/EventFinder';
import ItineraryBuilder from './pages/ItineraryBuilder';

import { BackgroundProvider } from './context/BackgroundContext';

function App() {
  return (
    <BackgroundProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/chat" element={<ChatGuide />} />
            <Route path="/story" element={<StoryTeller />} />
            <Route path="/events" element={<EventFinder />} />
            <Route path="/itinerary" element={<ItineraryBuilder />} />
          </Routes>
        </Layout>
      </Router>
    </BackgroundProvider>
  );
}

export default App;
