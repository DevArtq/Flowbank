// flowbank-frontend/src/components/BalanceCard.jsx
import React from 'react'
export default function BalanceCard({user}){
  return (
    <div className="card" style={{width:'100%', maxWidth:360}}>
      <div className="small">Conta</div>
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginTop:8}}>
        <div>
          <div style={{fontSize:18,fontWeight:700}}>{user?.name}</div>
          <div className="small">{user?.email}</div>
        </div>
        <div style={{textAlign:'right'}}>
          <div className="small">Saldo disponível</div>
          <div style={{fontSize:20,fontWeight:700}}>R$ {Number(user?.balance ?? 0).toFixed(2)}</div>
        </div>
      </div>
    </div>
  )
}
