import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Courses from './pages/Courses';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <div style={{ textAlign: 'center' }}>
        <nav style={{ padding: '10px', background: '#eee' }}>
          <Link to="/" style={{ margin: '0 15px' }}>Home</Link>
          <Link to="/courses" style={{ margin: '0 15px' }}>Courses</Link>
          <Link to="/contact" style={{ margin: '0 15px' }}>Contact</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;