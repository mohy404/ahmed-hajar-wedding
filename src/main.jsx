import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Music from './components/Music.jsx'
import SmoothScroll from './components/SmoothScroll.jsx'
import './styles.css'
import './effects.css'

createRoot(document.getElementById('root')).render(
  <>
    <App />
    <Music />
    <SmoothScroll />
  </>
)