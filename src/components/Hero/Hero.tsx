import styles from './Hero.module.css'
import { Button } from '../Button'


const HERO_IMAGE = '/man.svg'

export function Hero() {
  const handleStartNow = () => {
    document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' })
  }

  const heroText = (
    <>
      <h1 className={styles.title}>
        Start your<br />
        journey with us<br />
        <span className={styles.accent}>right now</span>
      </h1>
      <p className={styles.subtitle}>
        Complete the form below to unlock<br />
        an incredible financial bonus
      </p>
    </>
  )

  return (
    <section className={styles.hero}>

      <div className={styles.inner}>
        <div className={styles.content}>
            {heroText}
            <Button variant="primary" onClick={handleStartNow}>Start now</Button>
        </div>

        <div className={styles.imageWrapper}>
          <img
            src={HERO_IMAGE}
            alt="Fingerfunds — Start your journey"
            className={styles.personImg}
            draggable={false}
          />
        </div>
      </div>

      <div className={styles.mobileImageBg}>
        <img
          src={HERO_IMAGE}
          alt=""
          className={styles.mobilePersonImg}
          draggable={false}
        />
        <div className={styles.mobileGradient} />
      </div>

      <div className={styles.mobileContent}>
        {heroText}
        <Button variant="primary" onClick={handleStartNow}>Start now</Button>
      </div>
    </section>
  )
}
