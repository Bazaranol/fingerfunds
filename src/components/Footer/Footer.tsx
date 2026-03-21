import styles from './Footer.module.css'

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.legal}>
Understanding legal information is crucial for navigating various situations. 
It encompasses the rights and responsibilities of individuals and organizations. 
Legal terms can often seem complex, but they serve to protect and inform. It's essential to stay informed about laws that may affect you, whether in business, personal matters, or community interactions. 
Always consider consulting a legal professional for specific advice.
        </p>
        <p className={styles.copy}>All rights reserved © Fingerfunds 2026</p>
      </div>
    </footer>
  )
}