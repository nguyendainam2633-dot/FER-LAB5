import React from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  // Bỏ <React.StrictMode> nếu đang dùng — đôi khi gây render kép khi debug
  <App />
);