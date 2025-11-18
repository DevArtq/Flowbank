// flowbank-frontend/src/components/Register.jsx
import React, { useState } from 'react'
import { saveSession } from '../utils/storage'
import { useNavigate, Link } from 'react-router-dom'
import { registrarUsuario } from '../utils/api'

export default function Register(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [cpf, setCpf] = useState('')
  const [phone, setPhone] = useState('')
  const [dob, setDob] = useState('')
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)
  const nav = useNavigate()

  const handle = async (e) => {
    e.preventDefault()
    setLoading(true)
    setErr('')
    
    // basic CPF validation: 11 digits
    const cpfDigits = (cpf || '').replace(/\D/g,'')
    if(cpfDigits.length !== 11){
      setErr('CPF inválido. Informe 11 dígitos.')
      setLoading(false)
      return
    }
    // basic phone validation: at least 10 digits (DDD + number)
    const phoneDigits = (phone || '').replace(/\D/g,'')
    if(phoneDigits.length < 10){
      setErr('Telefone inválido. Informe o DDD e o número (mínimo 10 dígitos).')
      setLoading(false)
      return
    }
    // age validation: must be 18+
    if(!dob){
      setErr('Informe a data de nascimento.')
      setLoading(false)
      return
    }
    const birth = new Date(dob)
    if(Number.isNaN(birth.getTime())){
      setErr('Data de nascimento inválida.')
      setLoading(false)
      return
    }
    const today = new Date()
    let age = today.getFullYear() - birth.getFullYear()
    const m = today.getMonth() - birth.getMonth()
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
      age--
    }
    if(age < 18){
      setErr('É necessário ter mais de 18 anos para se registrar.')
      setLoading(false)
      return
    }

    // Preparar dados no formato esperado pelo backend
    const userData = {
      nome: name,
      email: email,
      senha: password,
      cpf: cpfDigits,
      telefone: phoneDigits,
      nascimento: dob
    }

    const result = await registrarUsuario(userData)
    
    if (!result.success) {
      setErr(result.error || 'Erro ao registrar')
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
        <div className="auth-title">Criar Conta</div>
        <div className="auth-sub">Abra sua conta grátis</div>
        <form onSubmit={handle}>
          <div className="form-group"><input className="form-input" placeholder="Nome completo" value={name} onChange={e=>setName(e.target.value)} required /></div>
          <div className="form-group"><input className="form-input" placeholder="seu@email.com" value={email} onChange={e=>setEmail(e.target.value)} required /></div>
          <div className="form-group"><input className="form-input" placeholder="CPF (somente dígitos)" value={cpf} onChange={e=>setCpf(e.target.value)} required maxLength={14} /></div>
          <div className="form-group"><input className="form-input" placeholder="Telefone (DDD + número)" value={phone} onChange={e=>setPhone(e.target.value)} required /></div>
          <div className="form-group"><input className="form-input" placeholder="Data de nascimento" type="date" value={dob} onChange={e=>setDob(e.target.value)} required /></div>
          <div className="form-group"><input className="form-input" placeholder="Senha" type="password" value={password} onChange={e=>setPassword(e.target.value)} required /></div>
          {err && <div style={{color:'var(--danger)',marginBottom:8}}>{err}</div>}
          <button className="btn btn-primary" type="submit" style={{width:'100%'}} disabled={loading}>
            {loading ? 'Cadastrando...' : 'Cadastrar'}
          </button>
        </form>
        <div style={{textAlign:'center',marginTop:12}} className="muted">Já tem conta? <Link to="/login">Entrar</Link></div>
      </div>
    </div>
  )
}
