import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';

// Page Components
import HeroSection from './components/Hero';
import Services from './components/Services';
import WhoWeAre from './components/WhoWeAre';
import DevelopmentPage from './components/DevelopmentPage';
import Contact from './components/Contact';
import ProgramsPage from './components/ProgramsPage';
import About from './components/About';
import NewsEventsPage from './components/NewsEventsPage';
import History from './components/History';
import Leadership from './components/Leadership';
import MissionVision from './components/MissionVision';
function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-grow">
          <Routes>
            {/* Home Page */}
            <Route
              path="/"
              element={
                <>
                  <HeroSection />
                  <Services />
                  <WhoWeAre />
                  <Contact/>
                </>
              }
            />

            {/* Development Page */}
            <Route path="/About" element={<About />} />
            <Route path="/programs" element={<ProgramsPage />} />
            <Route path="/development" element={<DevelopmentPage />} />
            <Route path="/news-events" element={<NewsEventsPage />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/history" element={<History />} />
        <Route path="/leadership" element={<Leadership />} />
        <Route path="/mission" element={<MissionVision />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
