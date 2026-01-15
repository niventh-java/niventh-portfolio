import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FaGithub, FaDiscord, FaLinkedin, FaInstagram, FaArrowRight, FaDownload } from 'react-icons/fa';
import AnimatedPage from '../components/AnimatedPage/AnimatedPage';
import styles from './Home.module.css';
import photo from '../assets/pin.jpeg'; 

function Home() {
  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/projects', label: 'Projects' },
    { to: '/services', label: 'Services' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <AnimatedPage>
      <div className={styles.pageWrapper}>
        <nav className={styles.navbar}>
          <ul className={styles.navLinks}>
            {navLinks.map((link) => (
              <li key={link.label}>
                <NavLink 
                  to={link.to} 
                  className={({ isActive }) => isActive ? styles.activeLink : styles.link}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <section className={styles.heroSection}>
          <div className={styles.textContent}>
            <div className={`${styles.statusBadge} ${styles.fadeUp}`}>
              <span className={styles.pulseDot}></span>
              Available for freelance work
            </div>
            
            <h1 className={`${styles.title} ${styles.fadeUp}`}>
              Hi, I'm <span className={styles.whiteText}>Niventh</span>
            </h1>
            <h2 className={`${styles.roleTitle} ${styles.fadeUp}`}>Java Backend Developer</h2>
            
            {/* Paragraph with Fade-Up */}
            <p className={`${styles.description} ${styles.fadeUp} ${styles.delay1}`}>
              I create beautiful, functional, and user-centered digital experiences. 
              With a focus on robust Java backends, I bring ideas to life through 
              clean code and thoughtful architecture.
            </p>

            <div className={`${styles.infoRow} ${styles.fadeUp} ${styles.delay2}`}>
              <span>📍 Based in India</span>
              <span className={styles.availText}>🟢 Available Now</span>
            </div>

            <div className={`${styles.ctaGroup} ${styles.fadeUp} ${styles.delay3}`}>
              <Link to="/contact" className={styles.btnHire}>
                Hire Me <FaArrowRight />
              </Link>
              <button className={styles.btnDownload}>
                <FaDownload /> Download CV
              </button>
            </div>

            <div className={`${styles.socials} ${styles.fadeUp} ${styles.delay4}`}>
              <span className={styles.followText}>Follow me:</span>
              <FaGithub className={styles.icon} />
              <FaDiscord className={styles.icon} />
              <FaLinkedin className={styles.icon} />
              <FaInstagram className={styles.icon} />
            </div>
          </div>

          <div className={styles.imageSide}>
            <div className={styles.imageFrame}>
              <img src={photo} alt="Niventh" className={styles.profileImg} />
              <div className={styles.systemBadge}>SYSTEM.ACTIVE()</div>
            </div>
          </div>
        </section>
      </div>
    </AnimatedPage>
  );
}

export default Home;