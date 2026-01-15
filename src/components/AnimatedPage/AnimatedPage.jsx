import React from 'react';
import styles from './AnimatedPage.module.css';

function AnimatedPage({ children }) {
  return (
    <div className={styles.animated}>
      {children}
    </div>
  );
}

export default AnimatedPage;