// flowbank-frontend/src/components/DashboardWidget.jsx
import React, { useEffect, useState } from 'react'
import { getRates } from '../utils/api'

export default function DashboardWidget({ base='BRL', symbols=['USD','EUR'] }){
  const [rates, setRates] = useState(null)
  const [err, setErr] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    let mounted = true
    setLoading(true)
    getRates(base, symbols).then(res=>{
      if(!mounted) return
      if(res.success){ setRates(res.data); setErr(null) }
      else setErr(res.error)
      setLoading(false)
    })
    return ()=>mounted=false
  },[base, symbols.join(',')])

  if(loading) return <div className="small">Carregando cotações...</div>
  if(err) return <div className="small" style={{color:'var(--danger)'}}>Erro: {err}</div>

  const ratesObj = rates?.rates || {}

  return (
    <div style={{display:'flex',gap:12,flexWrap:'wrap'}}>
      {Object.keys(ratesObj).map(k=>(
        <div className="card" key={k} style={{minWidth:120}}>
          <div className="small">{k}</div>
          <div style={{fontWeight:700,fontSize:18}}>{Number(ratesObj[k]).toFixed(4)}</div>
          <div className="small">Base {rates.base}</div>
        </div>
      ))}
    </div>
  )
}
