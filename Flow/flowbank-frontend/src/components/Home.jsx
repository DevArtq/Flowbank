// flowbank-frontend/src/components/Home.jsx
import React, { useEffect, useState } from 'react'
import NavBar from './NavBar'
import BalanceCard from './BalanceCard'
import DashboardWidget from './DashboardWidget'
import ExchangeRates from './ExchangeRates'
import TransactionsList from './TransactionsList'

import { loadSession, saveSession } from '../utils/storage'
import { listarTransacoes, criarTransacao } from '../utils/api'

const API_URL = 'http://localhost:8080/api'
const symbols = ['USD','EUR','JPY','GBP','CAD']

export default function Home() {

  const [user, setUser] = useState(loadSession())
  const [txs, setTxs] = useState([])

  // 🔥 SINCRONIZA SALDO DO BACKEND
  async function syncBalance() {
    const session = loadSession()
    if (!session?.email) return

    const res = await fetch(`${API_URL}/transactions/balance`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'X-User-Email': session.email
      }
    })

    if (!res.ok) return

    const data = await res.json()
    const realBalance = Number(data.balance || 0).toFixed(2)

    // Atualiza estado + session
    const updatedUser = { ...session, balance: realBalance }
    saveSession(updatedUser)
    setUser(updatedUser)
  }


  // 🔥 CARREGA EXTRATO + SALDO AO INICIAR
  useEffect(() => {
    async function loadAll() {
      await syncBalance()

      const r = await listarTransacoes()
      if (r.success) setTxs(r.txs)
    }

    loadAll()
  }, [])


  
  const onAddTx = async (tx) => {

    const res = await criarTransacao(tx)
    if (!res.success) return

    
    await syncBalance()

    
    const r = await listarTransacoes()
    if (r.success) setTxs(r.txs)
  }


  return (
    <>
      <NavBar />

      <div style={{maxWidth:1000, margin:'20px auto', padding:'0 20px'}}>
        
        <header style={{marginBottom:18}}>
          <h2 style={{margin:0}}>Bem-vindo!</h2>
          <div style={{color:'var(--muted)', marginTop:6}}>
            Confira seu saldo e transações recentes
          </div>
        </header>

        {/* SALDO + PIX */}
        <div className="card"
          style={{
            marginBottom:16,
            display:'flex',
            alignItems:'center',
            justifyContent:'space-between',
            gap:16,
            padding:'20px',
            flexWrap:'wrap'
          }}
        >
          <div style={{flex:1}}>
            <BalanceCard user={user} />
          </div>

          <a
            href="/pix"
            className="pix-cta"
            style={{
              display:'flex',
              alignItems:'center',
              justifyContent:'center',
              background:'#14b8a6',
              color:'#fff',
              padding:'16px 32px',
              borderRadius:12,
              fontWeight:700,
              fontSize:18,
              textDecoration:'none',
              cursor:'pointer',
              minWidth:180
            }}
          >
            PIX
          </a>
        </div>

        {/* DASHBOARD */}
        <div className="card" style={{marginBottom:16}}>
          <h4 className="small">Dashboard - Cotações</h4>
          <ExchangeRates />

          <div style={{
            borderTop:'1px solid #e5e7eb',
            marginTop:12,
            paddingTop:12
          }}>
            <DashboardWidget base="BRL" symbols={symbols} />
          </div>
        </div>

        {/* Transações Recentes */}
        <div className="card">
          <div style={{
            display:'flex',
            alignItems:'center',
            justifyContent:'space-between'
          }}>
            <h4 className="small" style={{margin:0}}>Transações Recentes</h4>
            <a href="/statement" style={{color:'var(--muted)', fontSize:14}}>
              Ver todas
            </a>
          </div>

          <div style={{marginTop:12}}>
            <TransactionsList txs={txs.slice(0,6)} />
          </div>
        </div>

      </div>
    </>
  )
}

