import styles from './Header.module.css'
import LogoSbg  from '../../assets/logo.svg';
import { Button } from '../Button'

const LoginIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M13 3H16C17.1 3 18 3.9 18 5V15C18 16.1 17.1 17 16 17H13" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M8 13L12 10L8 7" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2 10H12" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
  </svg>
)

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.logo}>
          <img src={LogoSbg} width={32} height={32} />
          <span className={styles.logoText}>Fingerfunds</span>
        </div>

        <nav className={styles.nav}>
          <Button variant="ghost" onClick={() => {}}>Login</Button>
          <Button variant="primary" onClick={() => {}}>Registration</Button>
        </nav>

        <button className={styles.mobileIcon} onClick={() => {}} aria-label="Login">
          <LoginIcon />
        </button>
      </div>
    </header>
  )
}
