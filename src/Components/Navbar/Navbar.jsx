import './Navbar.css';
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import voyage_logo from '../../assets/logo.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo-container">
        <NavLink to="/" onClick={() => setIsOpen(false)}>
          <img src={voyage_logo} alt="Voyage Logo" className="logo" />
        </NavLink>
      </div>

      {/* Hamburger (Mobile) */}
      <div className="menu-icon" onClick={() => setIsOpen(!isOpen)}>
        ☰
      </div>

      {/* Menu Items */}
      <ul className={`menu ${isOpen ? "open" : ""}`}>
        <li>
          <NavLink 
            to="/" 
            className={({ isActive }) => (isActive ? "active" : "")}
            onClick={() => setIsOpen(false)}
          >
            Home
          </NavLink>
        </li>

        <li>
          <NavLink 
            to="/portfolio" 
            className={({ isActive }) => (isActive ? "active" : "")}
            onClick={() => setIsOpen(false)}
          >
            Portfolio
          </NavLink>
        </li>

        <li>
          <NavLink 
            to="/aboutUs" 
            className={({ isActive }) => (isActive ? "active" : "")}
            onClick={() => setIsOpen(false)}
          >
            About Us
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/contactUs" 
            className={({ isActive }) => (isActive ? "active" : "")}
            onClick={() => setIsOpen(false)}
          >
            Contact Us
          </NavLink>
        </li>
        
        <li>
          <NavLink 
            to="/ourservices" 
            className={({ isActive }) => (isActive ? "active" : "")}
            onClick={() => setIsOpen(false)}
          >
            Our Services
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
