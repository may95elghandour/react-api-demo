
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import PostDetails from './pages/PostDetails';

export default function App(){
  return (
    <Router>
      <div className="app-container">
        <header className="app-header">
          <h1>React API Demo</h1>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/post/:id" element={<PostDetails />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
