import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

try {
  const savedTheme = localStorage.getItem('study-tracker-theme');
  if (savedTheme === 'espresso') {
    document.documentElement.setAttribute('data-theme', 'espresso');
  }
} catch (_) {}

createRoot(document.getElementById('root')).render(
  <React.StrictMode><App /></React.StrictMode>
);
