import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Home } from '../components/Home';
import { About } from '../components/About';
import { Services } from '../components/Services';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/Home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
      </Routes>
    </HashRouter>
  );
}

export default App;