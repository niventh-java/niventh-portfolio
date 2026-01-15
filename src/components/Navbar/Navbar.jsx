import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaHome, FaUser, FaCode, FaBriefcase, FaEnvelope } from 'react-icons/fa';
import styles from './Navbar.module.css';

const navLinks = [
  { to: '/', label: 'Home', icon: <FaHome /> },
  { to: '/about', label: 'About', icon: <FaUser /> },
  { to: '/projects', label: 'Projects', icon: <FaCode /> },
  { to: '/experience', label: 'Experience', icon: <FaBriefcase /> },
  { to: '/contact', label: 'Contact', icon: <FaEnvelope /> },
];

function Navbar() {
  return (
    <nav className={styles.navbarContainer}>
      <div className={styles.glassNav}>
        <div className={styles.logo}>
          N<span>.</span>
        </div>
        <ul className={styles.navLinks}>
          {navLinks.map(link => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
                }
                end={link.to === '/'}
              >
                <span className={styles.icon}>{link.icon}</span>
                <span className={styles.label}>{link.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;