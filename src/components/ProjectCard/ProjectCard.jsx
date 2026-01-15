import React from 'react';
import styles from './ProjectCard.module.css';

function ProjectCard({ image, title, description, tech, github, demo }) {
  return (
    <div className={styles.card} tabIndex={0}>
      <img src={image} alt={title} className={styles.image} />
      <div className={styles.content}>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className={styles.tech}>
          {tech.map(t => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div className={styles.links}>
          <a href={github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={demo} target="_blank" rel="noopener noreferrer">Live Demo</a>
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
