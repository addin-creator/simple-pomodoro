import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx' // Или App.jsx
import './index.css' // Убедись, что стили импортированы!

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)