import React, { useEffect, useState } from 'react';
import styles from './DarkModeToggle.module.css';

function DarkModeToggle() {
  const [dark, setDark] = useState(() =>
    window.matchMedia('(prefers-color-scheme: dark)').matches
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  }, [dark]);

  return (
    <button
      className={styles.toggle}
      aria-label="Toggle dark mode"
      onClick={() => setDark(d => !d)}
    >
      {dark ? '🌙' : '☀️'}
    </button>
  );
}

export default DarkModeToggle