// flowbank-frontend/src/components/EditUser.jsx
import React, { useState, useEffect } from 'react'
import NavBar from './NavBar'
import { loadSession, clearSession, saveSession } from '../utils/storage'
import { useNavigate } from 'react-router-dom'
import { atualizarUsuario, deletarUsuario } from '../utils/api'

// helper: convert ISO datetimes to YYYY-MM-DD, pass through if already in that form
const toInputDate = (d) => {
  if (!d) return ''
  if (/^\d{4}-\d{2}-\d{2}$/.test(d)) return d
  // try parse ISO or other date strings
  const dt = new Date(d)
  if (Number.isNaN(dt.getTime())) return ''
  const yyyy = dt.getFullYear()
  const mm = String(dt.getMonth() + 1).padStart(2,'0')
  const dd = String(dt.getDate()).padStart(2,'0')
  return `${yyyy}-${mm}-${dd}`
}

export default function EditUser(){
  const nav = useNavigate()
  const initialSess = loadSession()
  const [sess, setSess] = useState(initialSess)
  const [form, setForm] = useState({...initialSess, nascimento: toInputDate(initialSess?.nascimento)})
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState('')

  // Listen for storage changes (other tabs/windows) and update session/form once
  useEffect(() => {
    const handler = () => {
      const s = loadSession()
      setSess(s)
      setForm({...s, nascimento: toInputDate(s?.nascimento)})
    }
    window.addEventListener('storage', handler)
    return () => window.removeEventListener('storage', handler)
  }, [])

  const save = async (e) => {
    e.preventDefault()
    setLoading(true)
    setErr('')
    
    const updates = {
      Nome: form.Nome,
      telefone: form.telefone
    }

    // Incluir senha somente se o usuário informou uma nova senha
    if (form.senha && String(form.senha).trim() !== '') {
      updates.senha = form.senha
    }

    const result = await atualizarUsuario(sess.email, updates)
    
    if (!result.success) {
      setErr(result.error || 'Erro ao atualizar usuário')
      setLoading(false)
      return
    }
    
    saveSession(result.user)
    nav('/home')
  }

  const handleDelete = async () => {
    if(!confirm('Deseja excluir sua conta? Esta ação é irreversível.')) return
    
    setLoading(true)
    setErr('')
    
    const result = await deletarUsuario(sess.email)
    
    if (!result.success) {
      setErr(result.error || 'Erro ao deletar conta')
      setLoading(false)
      return
    }
    
    clearSession()
    nav('/login')
  }

  return (
    <>
      <NavBar />
      <div className="card" style={{maxWidth:720, margin:'20px auto'}}>
        <h3>Editar usuário</h3>
        {err && <div style={{color:'var(--danger)',marginBottom:12}}>{err}</div>}
        <form className="form" onSubmit={save}>
          <input className="input" placeholder="Nome" value={form.Nome || ''} onChange={e=>setForm({...form,Nome:e.target.value})} required />
          <input className="input" placeholder="Email" value={form.email || ''} disabled />
          <div className="row">
            <input className="input" placeholder="CPF" value={form.cpf || ''} disabled />
            <input
              className="input"
              placeholder="Telefone"
              value={form.telefone || ''}
              onChange={e=>setForm({...form,telefone:e.target.value})}
              onBlur={e => {
                // if user clears the telefone and leaves the field, restore the stored telefone
                if (!e.target.value || String(e.target.value).trim() === '') {
                  setForm(prev => ({...prev, telefone: sess?.telefone || ''}))
                }
              }}
            />
          </div>
          <div className="row">
            <input className="input" placeholder="Data de Nascimento" type="date" value={form.nascimento || ''} disabled />
            <input className="input" placeholder="Nova senha (deixe vazio para manter)" type="password" value={form.senha || ''} onChange={e=>setForm({...form,senha:e.target.value})} />
          </div>
          <div style={{display:'flex',gap:8}}>
            <button className="btn" type="submit" disabled={loading}>
              {loading ? 'Salvando...' : 'Salvar'}
            </button>
            <button type="button" className="btn ghost" onClick={()=>nav('/home')} disabled={loading}>Voltar</button>
            <button type="button" className="btn" style={{background:'var(--danger)'}} onClick={handleDelete} disabled={loading}>
              {loading ? 'Excluindo...' : 'Excluir conta'}
            </button>
          </div>
        </form>
      </div>
    </>
  )
}
