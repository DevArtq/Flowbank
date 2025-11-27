import { loadSession } from './storage'

const API_URL = 'http://localhost:8080/api'

// Exchange rates
export async function getRates(base = 'BRL', symbols = ['USD','EUR','JPY']) {
  try {
    const url = `https://api.exchangerate.host/latest?base=${encodeURIComponent(base)}&symbols=${encodeURIComponent(symbols.join(','))}`
    const res = await fetch(url)
    if(!res.ok) throw new Error('Erro na API de cotações')
    const data = await res.json()
    return { success: true, data }
  } catch (err){
    return { success: false, error: err.message }
  }
}

// Users API
export async function registrarUsuario(userData) {
  try {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error || 'Erro ao registrar')
    return { success: true, user: data }
  } catch (err) {
    return { success: false, error: err.message }
  }
}

export async function loginUsuario(email, senha) {
  try {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, senha })
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error || 'Usuário não encontrado')
    return { success: true, user: data }
  } catch (err) {
    return { success: false, error: err.message }
  }
}

export async function atualizarUsuario(email, updates) {
  try {
    const res = await fetch(`${API_URL}/users/${encodeURIComponent(email)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error || 'Erro ao atualizar')
    return { success: true, user: data.user }
  } catch (err) {
    return { success: false, error: err.message }
  }
}

export async function deletarUsuario(email) {
  try {
    const res = await fetch(`${API_URL}/users/${encodeURIComponent(email)}`, {
      method: 'DELETE'
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error || 'Erro ao deletar')
    return { success: true }
  } catch (err) {
    return { success: false, error: err.message }
  }
}

// ✔️ PIX — versão correta (UNICA)
export async function criarTransacao(transactionData) {
  try {
    const session = loadSession()
    const headers = { 
      'Content-Type': 'application/json',
      'X-User-Email': session?.email
    }

    const res = await fetch(`${API_URL}/transactions/pix`, {
      method: 'POST',
      mode: 'cors',
      headers,
      body: JSON.stringify(transactionData)
    })

    const data = await res.json()
    if (!res.ok) throw new Error(data.error || 'Erro ao criar transação Pix')
    
    return { success: true, updatedBalance: data.updatedBalance }
  } catch (err) {
    return { success: false, error: err.message }
  }
}

export async function listarTransacoes() {
  try {
    const session = loadSession()
    const headers = { 'Content-Type': 'application/json' }
    if (session && session.email) headers['X-User-Email'] = session.email

    const res = await fetch(`${API_URL}/transactions/me`, {
      method: 'GET',
      headers
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Erro ao listar transações');

    return { success: true, txs: data };
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function buscarExtratoUsuario() {
  try {
    const session = loadSession()
    const headers = { 'Content-Type': 'application/json' }
    if (session && session.email) headers['X-User-Email'] = session.email

    const res = await fetch(`${API_URL}/transactions/me`, {
      method: 'GET',
      headers
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Erro ao buscar extrato');

    return { success: true, transactions: data };
  } catch (err) {
    return { success: false, error: err.message };
  }
}
