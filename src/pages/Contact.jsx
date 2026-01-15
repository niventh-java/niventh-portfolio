import React, { useState } from 'react';
import AnimatedPage from '../components/AnimatedPage/AnimatedPage';
import { FaPaperPlane, FaLinkedin, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import styles from './Contact.module.css';

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
    // Suggestion: Add emailjs or a backend call here
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <AnimatedPage>
      <div className={styles.pageWrapper}>
        <section className={styles.contactContainer}>
          
          {/* Left Side: Contact Metadata */}
          <div className={`${styles.infoSide} ${styles.fadeUp}`}>
            <h2 className={styles.title}>Contact<span>.</span>Send()</h2>
            <p className={styles.subtitle}>
              Have a project in mind or just want to say hi? My inbox is always open.
            </p>

            <div className={styles.metaList}>
              <div className={styles.metaItem}>
                <FaEnvelope className={styles.metaIcon} />
                <div>
                  <p className={styles.metaLabel}>Email Me</p>
                  <a href="mailto:your.email@example.com" className={styles.metaLink}>niventh@email.com</a>
                </div>
              </div>
              <div className={styles.metaItem}>
                <FaLinkedin className={styles.metaIcon} />
                <div>
                  <p className={styles.metaLabel}>Network</p>
                  <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noreferrer" className={styles.metaLink}>linkedin.com/in/niventh</a>
                </div>
              </div>
              <div className={styles.metaItem}>
                <FaMapMarkerAlt className={styles.metaIcon} />
                <div>
                  <p className={styles.metaLabel}>Location</p>
                  <span className={styles.metaText}>India, Remote</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: The Glass Form */}
          <div className={`${styles.formSide} ${styles.fadeUp} ${styles.delay1}`}>
            <form className={styles.glassForm} onSubmit={handleSubmit}>
              <div className={styles.inputGroup}>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className={styles.input}
                />
              </div>
              
              <div className={styles.inputGroup}>
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className={styles.input}
                />
              </div>

              <div className={styles.inputGroup}>
                <textarea
                  name="message"
                  placeholder="How can I help you?"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  className={styles.textarea}
                />
              </div>

              <button type="submit" className={styles.submitBtn} disabled={submitted}>
                {submitted ? 'Message Dispatched!' : <>Send Message <FaPaperPlane /></>}
              </button>
            </form>
          </div>

        </section>
      </div>
    </AnimatedPage>
  );
}

export default Contact;