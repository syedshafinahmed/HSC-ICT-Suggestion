import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import QuestionsPage from './pages/QuestionsPage';
import './index.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/questions/:chapter" element={<QuestionsPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
