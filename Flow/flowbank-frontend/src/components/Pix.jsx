// flowbank-frontend/src/components/Pix.jsx
import React, { useState } from 'react'
import NavBar from './NavBar'
import { loadSession, saveSession } from '../utils/storage'
import { criarTransacao } from '../utils/api'
import { useNavigate } from 'react-router-dom'

export default function Pix(){
  const user = loadSession()
  const nav = useNavigate()
  const [toName, setToName] = useState('')
  const [cpf, setCpf] = useState('')
  const [amount, setAmount] = useState('')
  const [note, setNote] = useState('')
  const [err, setErr] = useState('')
  const [success, setSuccess] = useState('')

  const handle = (e) => {
    e.preventDefault()
    const val = parseFloat(amount)
    if(Number.isNaN(val) || val <= 0){ setErr('Valor inválido'); return }
    if(val > Number(user.balance)){ setErr('Saldo insuficiente'); return }

    // create pix transaction and send to server (server will persist per-user and update balance)
    const txOut = {
      user_email: user.email,
      title: `Pix para ${toName || cpf}`,
      type: 'Pix',
      amount: -val,
      date: new Date().toISOString(),
      note
    }

    ;(async ()=>{
      const res = await criarTransacao(txOut)
      if(!res.success){ setErr(res.error || 'Erro ao executar Pix'); return }
      // update session with new balance returned by server
      const updated = { ...user, balance: Number(res.updatedBalance).toFixed(2) }
      saveSession(updated)
      setSuccess('Pix executado e salvo na conta.')
      setErr('')
      setTimeout(()=>nav('/home'), 1200)
    })()
  }

  return (
    <>
      <NavBar />
      <div className="card" style={{maxWidth:680, margin:'20px auto'}}>
        <h3>Enviar Pix</h3>
        <form className="form" onSubmit={handle}>
          <input className="input" placeholder="Nome do destinatário" value={toName} onChange={e=>setToName(e.target.value)} />
          <input className="input" placeholder="CPF do destinatário" value={cpf} onChange={e=>setCpf(e.target.value)} />
          <input className="input" placeholder="Valor (R$)" value={amount} onChange={e=>setAmount(e.target.value)} required />
          <input className="input" placeholder="Observação (opcional)" value={note} onChange={e=>setNote(e.target.value)} />
          {err && <div style={{color:'var(--danger)'}}>{err}</div>}
          {success && <div style={{color:'var(--success)'}}>{success}</div>}
          <div style={{display:'flex',gap:8}}>
            <button className="btn" type="submit">Enviar Pix</button>
            <button type="button" className="btn ghost" onClick={()=>window.history.back()}>Cancelar</button>
          </div>
        </form>
      </div>
    </>
  )
}
