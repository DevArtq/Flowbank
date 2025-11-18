// flowbank-frontend/src/components/StatementFull.jsx
import React, { useEffect, useState } from 'react'
import NavBar from './NavBar'
import { loadSession } from '../utils/storage'
import { listarTransacoes, buscarExtratoUsuario } from '../utils/api'

export default function StatementFull(){
  const [txs, setTxs] = useState([])
  useEffect(()=>{
    buscarExtratoUsuario().then(r=>{ if(r.success) setTxs(r.transactions) })
  },[])

  const exportCSV = () => {
    const csv = ['title,type,amount,date,note', ...txs.map(t=>`${JSON.stringify(t.title)},${t.type},${t.amount},${t.date},${JSON.stringify(t.note||'')}`)].join('\n')
    const blob = new Blob([csv], {type:'text/csv'})
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = 'extrato_flowbank.csv'; a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <>
      <NavBar />
      <div className="card" style={{maxWidth:960, margin:'20px auto'}}>
        <h3>Extrato completo</h3>
        <div style={{marginBottom:10}}>
          <button className="btn" onClick={exportCSV}>Exportar CSV</button>
        </div>
        <div className="tx-list">
          {txs.length===0 && <div className="small">Sem transações.</div>}
          {txs.map((t,i)=>(
            <div className="tx" key={i}>
              <div>
                <div style={{fontWeight:600}}>{t.title}</div>
                <div className="small">{new Date(t.date).toLocaleString()}</div>
                <div className="small">{t.note}</div>
              </div>
              <div style={{textAlign:'right'}}>
                <div style={{color: t.amount < 0 ? 'var(--danger)' : 'var(--success)', fontWeight:700}}>
                  {t.amount < 0 ? '-' : '+'} R$ {Math.abs(Number(t.amount)).toFixed(2)}
                </div>
                <div className="small">{t.type}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
