import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import 'bootstrap/dist/css/bootstrap.min.css'
import './styles/theme.css'


// Respect external theme from your Portfolio Hub.
// If your hub stores localStorage('theme') = 'dark' | 'light', we apply it here.
const storedTheme = localStorage.getItem('theme')
if (storedTheme === 'dark' || storedTheme === 'light') {
  document.documentElement.setAttribute('data-theme', storedTheme)
}


ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)