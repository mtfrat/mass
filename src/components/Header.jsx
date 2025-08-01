import { useState } from 'react'
import './Header.css'

function Header({ currentSection, setCurrentSection, cartItemsCount, setIsCartOpen }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navItems = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'repuestos', label: 'Repuestos' },
    { id: 'consultas', label: 'Consultas' },
    { id: 'contacto', label: 'Contacto' }
  ]

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1 onClick={() => setCurrentSection('inicio')}>
            <span className="logo-mass">MASS</span>
            <span className="logo-repuestos">REPUESTOS</span>
          </h1>
        </div>
        
        <nav className={`nav ${isMobileMenuOpen ? 'nav-open' : ''}`}>
          {navItems.map(item => (
            <button
              key={item.id}
              className={`nav-item ${currentSection === item.id ? 'active' : ''}`}
              onClick={() => {
                setCurrentSection(item.id)
                setIsMobileMenuOpen(false)
              }}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="header-actions">
          <button className="search-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/>
              <path d="21 21l-4.35-4.35"/>
            </svg>
          </button>
          
          <button 
            className="cart-btn"
            onClick={() => setIsCartOpen(true)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"/>
              <path d="M20 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            {cartItemsCount > 0 && (
              <span className="cart-badge">{cartItemsCount}</span>
            )}
          </button>

          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header