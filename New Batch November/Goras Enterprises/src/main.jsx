import React from 'react';
import ReactDOM from 'react-dom/client';

// Design tokens and base styles must load before any component stylesheet.
import './styles/global.css';

import App from './App.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
