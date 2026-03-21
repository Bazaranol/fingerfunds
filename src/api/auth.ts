import type { RegisterPayload, RegisterResponse, RegisterSuccess, RegisterError } from '../types/auth'

export async function registerUser(payload: RegisterPayload): Promise<RegisterResponse> {
  try {
    const res = await fetch('/api/register.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    const data = await res.json()

    if (res.ok) {
      return { ok: true, data: data as RegisterSuccess }
    }

    return {
      ok: false,
      error: (data as RegisterError).error ?? 'Unexpected error',
      status: res.status,
    }
  } catch {
    return {
      ok: false,
      error: 'Network error. Please try again.',
      status: 0,
    }
  }
}
