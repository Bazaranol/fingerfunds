import { useState, useCallback } from 'react'
import { registerUser } from '../api/auth'
import { validateRegister, type FormErrors } from '../helpers/validateRegister'
import type { SubmitStatus } from '../types/auth'

export interface FormState {
  email: string
  password: string
}

export type { FormErrors }

export function useRegisterForm() {
  const [values, setValues] = useState<FormState>({ email: '', password: '' })
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [serverMessage, setServerMessage] = useState('')

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }, [])

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault()

      const validationErrors = validateRegister(values.email, values.password)
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors)
        return
      }

      setStatus('loading')
      setServerMessage('')

      const result = await registerUser({
        email: values.email.trim(),
        password: values.password,
      })

      if (result.ok) {
        setStatus('success')
        setServerMessage(result.data.message || 'Account created successfully!')
        localStorage.setItem('ff_token', result.data.token)
      } else {
        setStatus('error')
        setServerMessage(result.error)
      }
    },
    [values]
  )

  const reset = useCallback(() => {
    setValues({ email: '', password: '' })
    setErrors({})
    setStatus('idle')
    setServerMessage('')
  }, [])

  return { values, errors, status, serverMessage, handleChange, handleSubmit, reset }
}
