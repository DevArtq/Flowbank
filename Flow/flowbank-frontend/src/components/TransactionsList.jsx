// flowbank-frontend/src/components/TransactionsList.jsx
import React from 'react'

export default function TransactionsList({txs=[]}){
  if(!txs.length) return <div className="small">Nenhuma transação ainda.</div>
  return (
    <div className="tx-list">
      {txs.map((t, i)=>(
        <div className="tx" key={i}>
          <div>
            <div style={{fontWeight:600}}>{t.title}</div>
            <div className="small">{new Date(t.date).toLocaleString()}</div>
            {t.note && <div className="small">{t.note}</div>}
            {t.type === 'pix' && t.destinatario && <div className="small">Para: {t.destinatario}</div>}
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
  )
}
