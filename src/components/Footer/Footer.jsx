import React from 'react';
import styles from './Footer.module.css';

function Footer() {
  return (
    <footer className={styles.footer}>
      <div>
        <span>© {new Date().getFullYear()} John Doe</span>
      </div>
      <div className={styles.socials}>
        <a href="mailto:john.doe@email.com" aria-label="Email">
          <i className="fas fa-envelope"></i>
        </a>
        <a href="https://linkedin.com/in/johndoe" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <i className="fab fa-linkedin"></i>
        </a>
        <a href="https://github.com/johndoe" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <i className="fab fa-github"></i>
        </a>
      </div>
    </footer>
  );
}

export default Footer;