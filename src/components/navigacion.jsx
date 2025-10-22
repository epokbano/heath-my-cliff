import React, { useState, useRef, useEffect } from 'react'
import Links from './links' 

export default function Navigation() {
  const [open, setOpen] = useState(false)
  const btnRef = useRef(null)
  const firstLinkRef = useRef(null)

  
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        btnRef.current?.focus()
        setOpen(false)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  function toggleMenu() {
    
    setOpen((s) => !s)
    if (!open) {
      
      requestAnimationFrame(() => firstLinkRef.current?.focus())
    }
  }

  return (
    <div className="nav-wrap">
      <button
        ref={btnRef}
        type="button"
        className="menu-btn"
        onClick={toggleMenu}
        aria-expanded={open}
        aria-controls="site-menu"
        aria-label="Toggle menu"
      >
        freak
      </button>

      <nav id="site-menu" className={`menu ${open ? 'open' : ''}`} aria-hidden={!open}>
        {open ? <Links closeMenu={() => { btnRef.current?.focus(); setOpen(false) }} firstLinkRef={firstLinkRef} /> : null}
      </nav>
    </div>
  )
}