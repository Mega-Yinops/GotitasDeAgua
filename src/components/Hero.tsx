import React from 'react'
import '../assets/styles/Hero.css'
import logoImage from '../assets/images/logo.jpg'

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <img 
          src={logoImage}
          alt="Gotitas de Agua Logo" 
          className="hero-logo"
        />
        <h1 className="hero-title">Gotitas de Agua</h1>
        <p className="hero-slogan">
          Cada gota cuenta, cuidémosla juntos. Cuidar el agua hoy es asegurar la vida mañana.
        </p>
      </div>
    </section>
  )
}

export default Hero
