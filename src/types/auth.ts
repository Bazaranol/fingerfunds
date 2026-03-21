export interface RegisterPayload {
  email: string
  password: string
}

export interface RegisterSuccess {
  token: string
  message: string
}

export interface RegisterError {
  error: string
}

export type RegisterResponse =
  | { ok: true; data: RegisterSuccess }
  | { ok: false; error: string; status: number }

export type SubmitStatus = 'idle' | 'loading' | 'success' | 'error'
