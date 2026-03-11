import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Homeowners from './pages/Homeowners';
import Commercial from './pages/Commercial';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-transparent">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/homeowners" element={<Homeowners />} />
            <Route path="/commercial" element={<Commercial />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}


export default App;
