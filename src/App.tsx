import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import StartJourney from './pages/StartJourney';

function App() {
  const [language, setLanguage] = useState<'en' | 'ar'>('en');

  return (
    <Router>
      <div className="min-h-screen bg-[#2d2d2d]" dir={language === 'ar' ? 'rtl' : 'ltr'}>
        <Navbar language={language} setLanguage={setLanguage} />
        <Routes>
          <Route path="/" element={<Home language={language} />} />
          <Route path="/services" element={<Services language={language} />} />
          <Route path="/about" element={<About language={language} />} />
          <Route path="/contact" element={<Contact language={language} />} />
          <Route path="/start-journey" element={<StartJourney language={language} />} />
        </Routes>
        <Footer language={language} />
      </div>
    </Router>
  );
}

export default App;
