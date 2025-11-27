
import React, { useState, useEffect } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { saveBalanceHidden, loadBalanceHidden } from '../utils/storage'

export default function BalanceCard({ user }){

  
  const [hidden, setHidden] = useState(loadBalanceHidden())

  
  useEffect(() => {
    saveBalanceHidden(hidden)
  }, [hidden])

  return (
    <div className="card" style={{width:'100%', maxWidth:360}}>
      <div className="small">Conta</div>

      <div style={{
        display:'flex',
        alignItems:'center',
        justifyContent:'space-between',
        marginTop:8
      }}>
        
        {/* Nome + e-mail */}
        <div>
          <div style={{fontSize:18,fontWeight:700}}>{user?.nome}</div>
          <div className="small">{user?.email}</div>
        </div>

        {/* Saldo + olho */}
        <div style={{textAlign:'right'}}>
          <div 
            className="small" 
            style={{
              display:'flex',
              alignItems:'center',
              justifyContent:'flex-end',
              gap:8
            }}
          >
            Saldo disponível

            <button
              onClick={() => setHidden(!hidden)}
              style={{
                background:'none',
                border:'none',
                cursor:'pointer',
                padding:0
              }}
            >
              {hidden ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <div style={{fontSize:20,fontWeight:700, marginTop:4}}>
            {hidden
              ? 'R$ ••••••'
              : `R$ ${Number(user?.balance ?? 0).toFixed(2)}`
            }
          </div>
        </div>
      </div>
    </div>
  )
}
