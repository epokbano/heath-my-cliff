import React from 'react'
import ReactDOM from 'react-dom/client'
import './scss/main.css'
import Home from './components/hom'
import Navigation from './components/navigacion'
import About from './components/abut'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Links from './components/links'
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <header>
        <Navigation />
      </header>

      {/* page wrapper — use .page-container from your _body.scss */}
      <div className="page-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/links" element={<Links />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>

      <footer></footer>
    </BrowserRouter>
  </React.StrictMode>
)