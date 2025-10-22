import React from 'react'
import Links from './links'
import profile from '../img/hivclif.png'
export default function Home() {
  return (
    <div className="home center-vert">
      <div className="hero-card">
        <img src={profile} alt="Your Name" className="home__photo responsive-photo" />
        <h1 className="h-intro"  suppressContentEditableWarning>Jakub Karp</h1>
        <p className="h-sub" suppressContentEditableWarning>
          warto mnie zatrudnic trust :D 
        </p>
      </div>
    </div>
  )
}