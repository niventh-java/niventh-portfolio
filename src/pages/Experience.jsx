import React from 'react';
import AnimatedPage from '../components/AnimatedPage/AnimatedPage';
import styles from './Experience.module.css';

function Experience() {
  return (
    <AnimatedPage>
      <section className={styles.experience}>
        <h2>Experience & Education</h2>
        <div className={styles.timeline}>
          <div className={styles.item}>
            <h3>BSc Computer Science</h3>
            <span>University of Example, 2021 - 2024</span>
            <p>
              Graduated with honors. Relevant coursework: Data Structures, Algorithms, Software Engineering, Databases.
            </p>
          </div>
          <div className={styles.item}>
            <h3>Java Developer Intern</h3>
            <span>Acme Tech, Summer 2023</span>
            <p>
              Developed REST APIs and contributed to backend services using Java and Spring Boot. Collaborated in an Agile team.
            </p>
          </div>
          <div className={styles.item}>
            <h3>Open Source Contributor</h3>
            <span>2022 - Present</span>
            <p>
              Contributed bug fixes and documentation to beginner-friendly Java projects on GitHub.
            </p>
          </div>
        </div>
      </section>
    </AnimatedPage>
  );
}

export default Experience;
