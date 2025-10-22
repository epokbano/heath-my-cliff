import React from 'react'
import { Link } from 'react-router-dom'

export default function Links({ closeMenu, firstLinkRef }) {
  const handleClick = () => {
    if (typeof closeMenu === 'function') closeMenu()
  }

  return (
    <>
      <Link to="/home" onClick={handleClick} ref={firstLinkRef || undefined}>Home</Link>
      <Link to="/about" onClick={handleClick}>About</Link>

      <a
        href="https://www.linkedin.com/in/jakub-karpinski-a72033368"
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
      >
        LinkedIn
      </a>

      <a
        href="https://github.com/epokbano"
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
      >
        GitHub
      </a>

      
    </>
  )
}