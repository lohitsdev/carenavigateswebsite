import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import GAListener from './GAListener';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <GAListener />
    <App />
  </React.StrictMode>
);
