
export const STORAGE_KEYS = {
  SESS: 'flowbank_session_v1',
  BALANCE_HIDDEN: 'flowbank_balance_hidden_v1'
}

export const load = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch (e) {
    return fallback
  }
}

export const save = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data))
}

// Session
export const saveSession = (user) => save(STORAGE_KEYS.SESS, user)
export const loadSession = () => load(STORAGE_KEYS.SESS, null)
export const clearSession = () => localStorage.removeItem(STORAGE_KEYS.SESS)

// Balance Hidden (👁 ocultar saldo)
export const saveBalanceHidden = (value) =>
  save(STORAGE_KEYS.BALANCE_HIDDEN, value)

export const loadBalanceHidden = () =>
  load(STORAGE_KEYS.BALANCE_HIDDEN, false)
