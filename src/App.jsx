import React, { useRef } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './cmponents/Navbar';
import Footer from './cmponents/Footer';

import Home from './pages/Home';
import RRCladdingStones from './pages/RRCladdingStones';
import StoneCladdings from './pages/StoneCladdings';
import AthangudiTiles from './pages/AthangudiTiles';
import ClayProducts from './pages/ClayProducts';
import ScrollToTop from "./ScrollToTop";

function App() {
    const contactRef = useRef(null);
    const footerRef = useRef(null)

  return (
    <Router>
      <ScrollToTop />
      <Navbar 
      contactRef={contactRef}
      footerRef={footerRef} 
      />
      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home 
          contactRef={contactRef}
          />} />
          <Route path="/rr-cladding-stones" element={<RRCladdingStones />} />
          <Route path="/stone-claddings" element={<StoneCladdings />} />
          <Route path="/athangudi-tiles" element={<AthangudiTiles />} />
          <Route path="/clay-products" element={<ClayProducts />} />
        </Routes>
      </main>
      <Footer  ref={footerRef}/>
    </Router>
  );
}

export default App;
