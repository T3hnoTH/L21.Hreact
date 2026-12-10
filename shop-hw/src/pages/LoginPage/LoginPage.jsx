import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router'
import FormField from '../../components/FormField/FormField.jsx'
import { useAuth } from '../../hooks/useAuth.js'
import styles from './LoginPage.module.css'

// Тестовий акаунт DummyJSON (будь-який користувач з https://dummyjson.com/users)
const DEMO_USER = { username: 'emilys', password: 'emilyspass' }

function LoginPage() {
  const { isAuth, sessionExpired, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  // Куди повернутися після входу (якщо нас сюди перенаправив ProtectedRoute)
  const from = location.state?.from ?? '/profile'

  // Керовані поля форми
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(true)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Уже увійшли? Тоді на цій сторінці нічого робити
  if (isAuth) {
    return <Navigate to={from} replace />
  }

  async function handleSubmit(event) {
    event.preventDefault() // не перезавантажуємо сторінку

    if (!username.trim() || !password) {
      setError('Введіть логін і пароль')
      return
    }

    setIsSubmitting(true)
    setError('')
    try {
      await login(username.trim(), password, remember)
      navigate(from, { replace: true })
    } catch (loginError) {
      setError(loginError.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  function fillDemo() {
    setUsername(DEMO_USER.username)
    setPassword(DEMO_USER.password)
    setError('')
  }

  const displayedError = error || (sessionExpired ? 'Сесія завершилась — увійдіть ще раз' : '')

  return (
    <div className={styles.page}>
      <form className={styles.card} onSubmit={handleSubmit} noValidate>
        <h1 className={styles.title}>Вхід</h1>
        <p className={styles.subtitle}>Увійдіть, щоб оформити замовлення і бачити свій профіль.</p>

        <FormField
          id="username"
          label="Логін"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          autoComplete="username"
        />

        <div className={styles.passwordField}>
          <div className={styles.passwordHeader}>
            <label className={styles.label} htmlFor="password">
              Пароль
            </label>
            <button
              type="button"
              className={styles.togglePassword}
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? 'Сховати пароль' : 'Показати пароль'}
            </button>
          </div>
          <input
            id="password"
            className={styles.input}
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
          />
        </div>

        <label className={styles.remember}>
          <input
            type="checkbox"
            checked={remember}
            onChange={(event) => setRemember(event.target.checked)}
          />
          Запам'ятати мене
        </label>

        {displayedError && (
          <p className={styles.error} role="alert">
            {displayedError}
          </p>
        )}

        <button type="submit" className={styles.submit} disabled={isSubmitting}>
          {isSubmitting ? 'Входимо...' : 'Увійти'}
        </button>

        <div className={styles.demo}>
          Тестовий акаунт: <code>{DEMO_USER.username}</code> / <code>{DEMO_USER.password}</code>
          <button type="button" className={styles.demoButton} onClick={fillDemo}>
            Заповнити
          </button>
        </div>
      </form>
    </div>
  )
}

export default LoginPage
