// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css'; // O nosso CSS em branco
import { BrowserRouter } from 'react-router-dom'; // <-- IMPORTE ISSO

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* "Embrulhe" o App com o BrowserRouter */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);