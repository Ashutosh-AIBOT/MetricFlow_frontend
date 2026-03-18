import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import SocialMediaAdsProject from './pages/SocialMediaAds-Project';
import SocialModelPage from './pages/SocialModelPage';
import './styles/global.css';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project/social-media-ads" element={<SocialMediaAdsProject />} />
        <Route path="/project/social-media-ads/model" element={<SocialModelPage />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
