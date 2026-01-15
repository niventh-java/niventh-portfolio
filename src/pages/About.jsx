import React from 'react';
import AnimatedPage from '../components/AnimatedPage/AnimatedPage';
import styles from './About.module.css';
import photo from '../assets/prof.PNG'; // Your professional photo

function About() {
  return (
    <AnimatedPage>
      <div className={styles.pageWrapper}>
        <section className={styles.aboutContent}>
          
          {/* Left Side: Text Content */}
          <div className={styles.textSide}>
            <h2 className={styles.sectionHeader}>ABOUT ME</h2>
            
            <p className={`${styles.description} ${styles.fadeUp}`}>
              Hi! I'm <strong>Niventh</strong>, a passionate and creative 
              <strong> Java Backend Developer</strong> based in India.
            </p>

            <p className={`${styles.description} ${styles.fadeUp} ${styles.delay1}`}>
              I'm currently a Computer Science student, where I've developed a deep interest in 
              designing robust and scalable backend systems. I focus on bridging the gap 
              between high-performance server logic and intuitive user experiences.
            </p>

            <p className={`${styles.description} ${styles.fadeUp} ${styles.delay2}`}>
              I'm particularly focused on modern backend architecture, 
              responsive system design, and building secure RESTful APIs that 
              blend efficiency with functionality.
            </p>

            <div className={`${styles.skillsSection} ${styles.fadeUp} ${styles.delay3}`}>
              <h3 className={styles.skillTitle}>Right now, I'm improving my skills in:</h3>
              <ul className={styles.skillList}>
                <li><span>#</span> Spring Boot and Microservices</li>
                <li><span>#</span> Java, SQL, and Hibernate for robust backends</li>
                <li><span>#</span> Creating personal projects and exploring new cloud technologies</li>
              </ul>
            </div>
          </div>

          {/* Right Side: Image with Cherry Frame */}
          <div className={styles.imageSide}>
            <div className={styles.frameContainer}>
              <div className={styles.tapeTop}></div>
              <div className={styles.photoFrame}>
                <img src={photo} alt="Niventh" className={styles.aboutImg} />
              </div>
              <div className={styles.tapeBottom}></div>
              <div className={styles.frameGlow}></div>
            </div>
          </div>

        </section>
      </div>
    </AnimatedPage>
  );
}

export default About;