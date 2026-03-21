import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { RegistrationForm } from './components/RegistrationForm'
import { Footer } from './components/Footer'
import styles from './App.module.css'

export default function App() {
  return (
    <div className={styles.root}>
      <Header />
      <main>
        <Hero />
        <RegistrationForm />
      </main>
      <Footer />
    </div>
  )
}