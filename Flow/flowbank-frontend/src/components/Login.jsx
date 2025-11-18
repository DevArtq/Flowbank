// flowbank-frontend/src/components/Login.jsx
import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { saveSession } from '../utils/storage'
import { loginUsuario } from '../utils/api'

export default function Login(){
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)
  const nav = useNavigate()

  const handle = async (e) => {
    e.preventDefault()
    setLoading(true)
    setErr('')
    
    const result = await loginUsuario(email, pass)
    
    if (!result.success) {
      setErr(result.error || 'Erro ao fazer login')
      setLoading(false)
      return
    }
    
    saveSession(result.user)
    nav('/home')
  }

  return (
    <div className="auth-wrap">
      <div className="auth-box card">
        <div className="logo-circle">
          <svg viewBox="0 0 24 24"><path d="M7 12h10" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/></svg>
        </div>
        <div className="auth-title">FlowBank</div>
        <div className="auth-sub">Entre na sua conta</div>
        <form onSubmit={handle}>
          <div className="form-group">
            <input className="form-input" placeholder="seu@email.com" value={email} onChange={e=>setEmail(e.target.value)} required />
          </div>
          <div className="form-group">
            <input className="form-input" placeholder="Senha" type="password" value={pass} onChange={e=>setPass(e.target.value)} required />
          </div>
          {err && <div style={{color:'var(--danger)',marginBottom:8}}>{err}</div>}
          <button className="btn btn-primary" type="submit" style={{width:'100%'}} disabled={loading}>
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>
        <div style={{textAlign:'center',marginTop:12}} className="muted">Não tem conta? <Link to="/register">Cadastre-se</Link></div>
      </div>
    </div>
  )
}
