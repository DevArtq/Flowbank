// flowbank-frontend/src/components/Home.jsx
import React, { useEffect, useState } from 'react'
import NavBar from './NavBar'
import BalanceCard from './BalanceCard'
import DashboardWidget from './DashboardWidget'
import ExchangeRates from './ExchangeRates'
import TransactionsList from './TransactionsList'
import { loadSession, saveSession } from '../utils/storage'
import { listarTransacoes, criarTransacao, buscarExtratoUsuario } from '../utils/api'

// local helper for currency symbols to show
const symbols = ['USD','EUR','JPY','GBP','CAD']

export default function Home(){
  const [user, setUser] = useState(loadSession())
  const [txs, setTxsState] = useState([])

  useEffect(()=>{
    buscarExtratoUsuario().then(r=>{ if(r.success) setTxsState(r.transactions) })
  },[])

  // Atualiza saldo e extrato após transação
  const onAddTx = async (tx) => {
    const res = await criarTransacao(tx)
    if (!res.success) return
    // Atualiza saldo do usuário
    setUser(prev => ({ ...prev, balance: Number(res.updatedBalance).toFixed(2) }))
    // Atualiza lista de transações
    buscarExtratoUsuario().then(r=>{ if(r.success) setTxsState(r.transactions) })
  }

  return (
    <>
      <NavBar />
      {/* central container similar à imagem (mantém Dashboard) */}
      <div style={{maxWidth:1000, margin:'20px auto', padding: '0 20px'}}>
        <header style={{marginBottom:18}}>
          <h2 style={{margin:0}}>Bem-vindo!</h2>
          <div style={{color:'var(--muted)', marginTop:6}}>Confira seu saldo e transações recentes</div>
        </header>

        {/* Saldo com ícone Pix clicável à direita */}
        <div className="card" style={{marginBottom:16, display:'flex', alignItems:'center', justifyContent:'space-between', gap:16, padding:'20px', flexWrap:'wrap'}}>
          <div style={{flex:1, display:'flex', alignItems:'center'}}>
            <BalanceCard user={user} />
          </div>
          <a
            href="/pix"
            className="pix-cta"
            style={{display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',textDecoration:'none',background:'#14b8a6',color:'#ffffff',padding:'16px 32px',borderRadius:12,fontWeight:700,fontSize:18,transition:'background 0.2s, transform 0.2s',minWidth:180,flexShrink:0}}
            onMouseEnter={(e) => { e.currentTarget.style.background = '#0d9488'; e.currentTarget.style.transform = 'scale(1.05)'}}
            onMouseLeave={(e) => { e.currentTarget.style.background = '#14b8a6'; e.currentTarget.style.transform = 'scale(1)'}}
          >
            PIX
          </a>
        </div>

        {/* Dashboard - Cotações com taxa de câmbio */}
        <div className="card" style={{marginBottom:16}}>
          <h4 className="small">Dashboard - Cotações</h4>
          <ExchangeRates />
          <div style={{borderTop:'1px solid #e5e7eb', marginTop:12, paddingTop:12}}>
            <DashboardWidget base="BRL" symbols={symbols} />
          </div>
        </div>

        {/* Transações Recentes com "Ver todas" */}
        <div className="card">
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
            <h4 className="small" style={{margin:0}}>Transações Recentes</h4>
            <a href="/statement" style={{color:'var(--muted)',fontSize:14}}>Ver todas</a>
          </div>
          <div style={{marginTop:12}}>
            <TransactionsList txs={txs.slice(0,6)} />
          </div>
        </div>
      </div>
    </>
  )
}
