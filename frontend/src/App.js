import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import BookDetails from './pages/BookDetails';

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  return (
    <div className="App">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <a href="/" className="logo">
              <i className="fas fa-book" style={{ marginRight: '0.5rem' }}></i>
              Book Explorer
            </a>

            <nav>
              <ul className="nav-links">
                <li><a href="/">Home</a></li>
                <li><a href="https://books.toscrape.com" target="_blank" rel="noopener noreferrer">Source</a></li>
                <li>
                  <button onClick={toggleTheme} className="btn btn-sm btn-outline">
                    {theme === 'light' ? 'Dark' : 'Light'} Mode
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/book/:id" element={<BookDetails />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer style={{ 
        background: 'var(--background-secondary)', 
        borderTop: '1px solid var(--border-secondary)', 
        padding: '2rem 0',
        marginTop: 'auto'
      }}>
        <div className="container text-center">
          <p style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
            Built with React, Node.js, Express, and MongoDB
          </p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
            Data sourced from{' '}
            <a 
              href="https://books.toscrape.com" 
              target="_blank" 
              rel="noopener noreferrer"
              style={{ color: 'var(--accent-primary)', textDecoration: 'none' }}
            >
              Books to Scrape
            </a>
            {' '}• © {new Date().getFullYear()} Book Explorer
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
