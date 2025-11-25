import { NavLink } from 'react-router-dom'
import { useState } from 'react'
import '../App.css' 

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  return (
    <header className="header">
      <div className="logo">🐾 Lost & Found Pets</div>
      <button className="hamburger" onClick={toggleMenu} aria-label="Toggle menu">
        &#9776;
      </button>
      <nav className={isOpen ? 'nav-open' : ''}>
        <ul className="nav-links">
          <li><NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''} onClick={() => setIsOpen(false)}>Home</NavLink></li>
          <li><NavLink to="/add-lost-pet" className={({ isActive }) => isActive ? 'active' : ''} onClick={() => setIsOpen(false)}>Add Lost Pet</NavLink></li>
          <li><NavLink to="/add-found-pet" className={({ isActive }) => isActive ? 'active' : ''} onClick={() => setIsOpen(false)}>Add Found Pet</NavLink></li>
          <li><NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''} onClick={() => setIsOpen(false)}>About</NavLink></li>
          <li><NavLink to="/contact" className={({ isActive }) => isActive ? 'active' : ''} onClick={() => setIsOpen(false)}>Contact</NavLink></li>
        </ul>
      </nav>
    </header>
  )
}

export default Header
