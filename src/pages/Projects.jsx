import React from 'react';
import AnimatedPage from '../components/AnimatedPage/AnimatedPage';
import ProjectCard from '../components/ProjectCard/ProjectCard';
import styles from './Projects.module.css';
import project1 from '../assets/project1.png';
import project2 from '../assets/project2.png';
import project3 from '../assets/project3.png';

const projects = [
  {
    image: project1,
    title: 'Task Manager App',
    description: 'A high-performance CRUD application for real-time task orchestration.',
    tech: ['Java', 'Spring Boot', 'React'],
    github: 'https://github.com/johndoe/task-manager',
    demo: '#',
    status: 'v1.0.4' // Extra content for the "Amine" look
  },
  {
    image: project2,
    title: 'Personal Blog',
    description: 'A custom-built CMS platform for technical documentation and Java tutorials.',
    tech: ['Java', 'Spring Boot', 'Thymeleaf'],
    github: 'https://github.com/johndoe/personal-blog',
    demo: '#',
    status: 'Stable'
  },
  {
    image: project3,
    title: 'Weather Dashboard',
    description: 'Environmental data visualization utilizing RESTful API integration.',
    tech: ['JavaScript', 'React', 'CSS'],
    github: 'https://github.com/johndoe/weather-dashboard',
    demo: '#',
    status: 'Live'
  },
];

function Projects() {
  return (
    <AnimatedPage>
      <div className={styles.pageWrapper}>
        <section className={styles.projects}>
          <h2 className={styles.title}>Engineer<span>.</span>Projects()</h2>
          <div className={styles.grid}>
            {projects.map((p, index) => (
              <div key={p.title} className={styles.cardContainer} style={{ "--index": index }}>
                <div className={styles.tape}></div> 
                <ProjectCard {...p} />
                {/* Custom Status Badge added to the card */}
                <div className={styles.statusLabel}>{p.status}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AnimatedPage>
  );
}

export default Projects;