// App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HeroSection from './components/Hero';
import Footer from './components/Footer';
import Services from './components/Services';
// Import your other components

function App() {
  return (
              <div className="min-h-screen flex flex-col">

    <Router>

      <Header />
            <main className="flex-grow">

      <HeroSection/>
      <Services/>
        </main>
      <Footer/>
      <Routes>
        {/* <Route path="/" element={<Home />} />
        <Route path="/history" element={<History />} />
        <Route path="/leadership" element={<Leadership />} />
        <Route path="/mission" element={<Mission />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/news" element={<News />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/donate" element={<Donate />} /> */}
      </Routes>
    </Router>
        </div>
          
  );
}

export default App;