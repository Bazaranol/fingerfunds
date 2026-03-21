import { useRegisterForm } from '../../hooks/useRegisterForm'
import styles from './RegistrationForm.module.css'
import { Button } from '../Button'

export function RegistrationForm() {
  const { values, errors, status, serverMessage, handleChange, handleSubmit, reset } =
    useRegisterForm()

  if (status === 'success') {
    return (
      <section id="register" className={styles.section}>
        <div className={styles.inner}>
          <h2 className={styles.heading}>
            Create your <span className={styles.accent}>free</span> account
          </h2>
          <div className={styles.card}>
            <div className={styles.successState}>
              <div className={styles.successIcon}>✓</div>
              <p className={styles.successTitle}>Account created!</p>
              <p className={styles.successSub}>{serverMessage}</p>
              <Button variant="dark" onClick={reset}>
                Create another account
              </Button>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="register" className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.heading}>
          Create your <span className={styles.accent}>free</span> account
        </h2>

        <div className={styles.card}>
          <form onSubmit={handleSubmit} noValidate>
            <div className={styles.fieldGroup}>
              <div className={styles.field}>
                <input
                  className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={values.email}
                  onChange={handleChange}
                  autoComplete="email"
                  disabled={status === 'loading'}
                />
                {errors.email && (
                  <span className={styles.errorMsg}>{errors.email}</span>
                )}
              </div>

              <div className={styles.field}>
                <input
                  className={`${styles.input} ${errors.password ? styles.inputError : ''}`}
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={values.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  disabled={status === 'loading'}
                />
                {errors.password && (
                  <span className={styles.errorMsg}>{errors.password}</span>
                )}
              </div>
            </div>

            {status === 'error' && serverMessage && (
              <div className={styles.serverError}>{serverMessage}</div>
            )}

             <Button
              variant="dark"
              fullWidth
              type="submit"
              loading={status === 'loading'}
              className={styles.submitBtn}
            >
              Join now
            </Button>

            <p className={styles.legal}>
              By clicking this button, you agree to our{' '}
              <a href="#" className={styles.legalLink}>Terms and Conditions</a>
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
