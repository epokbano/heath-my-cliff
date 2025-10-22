import React from 'react'
import profile from '../img/wild.png'
export default function About() {
  return (
    <div className="about page-container">
      <label className="about__label" aria-label="About">
        <div className="about__text">
          <h1>o mnie</h1>
          <h1>
            <a
              href="https://www.youtube.com/watch?v=HKjDDvweMNs"
              target="_blank"
              rel="noopener noreferrer"
              className="about__link"
            >
              i lost my wife bruh
              <br />
              roland type shi
            </a>
          </h1>
        </div>

        <div className="about__image" aria-hidden="false">
          <img src={profile} alt="Jakub Karp" />
        </div>
      </label>
    </div>
  )
}