// flowbank-frontend/src/utils/storage.js
// Session management (stored in localStorage, but not users data)
export const STORAGE_KEYS = {
  SESS: 'flowbank_session_v1'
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

// Session management
export const saveSession = (user) => save(STORAGE_KEYS.SESS, user)
export const loadSession = () => load(STORAGE_KEYS.SESS, null)
export const clearSession = () => localStorage.removeItem(STORAGE_KEYS.SESS)
// Note: transactions are persisted on the server per-account.
// Keep only session helpers here. Do not store transactions in localStorage.
