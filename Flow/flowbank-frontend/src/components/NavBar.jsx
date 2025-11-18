// flowbank-frontend/src/components/NavBar.jsx
import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { clearSession, loadSession } from '../utils/storage'

export default function NavBar(){
  const user = loadSession()
  const nav = useNavigate()
  const [open, setOpen] = useState(false)
  const logout = () => {
    clearSession()
    nav('/login')
  }

  // estilo base para links (borda azul). Quando ativo, será preenchido em verde.
  const linkStyle = ({isActive}) => ({
    display: 'inline-block',
    padding: '8px 12px',
    borderRadius: 10,
    border: isActive ? '2px solid #10b981' : '2px solid #0b5cff', // verde ativo / azul default
    background: isActive ? '#10b981' : 'transparent',          // preenchimento verde quando ativo
    color: isActive ? '#ffffff' : 'inherit',
    textDecoration: 'none',
    fontWeight: 600,
  })

  return (
    <nav className="app-nav" style={{padding: '10px 18px', borderRadius: 12}}>
      <div className="container" style={{display:'flex', alignItems:'center', justifyContent:'space-between', position:'relative'}}>
        <div className="brand" style={{display:'flex', alignItems:'center', gap:6, paddingLeft:4}}>
          <div style={{fontWeight:700}}>FlowBank</div>
        </div>

        <div style={{display:'flex', alignItems:'center', gap:8}}>
          <button className={`mobile-menu-button ${open ? 'open' : ''}`} onClick={()=>setOpen(o=>!o)} aria-label="Abrir menu">☰</button>
          <div className={`links ${open ? 'open' : ''}`} style={{paddingRight:4}}>
            {user && <>
              <NavLink to="/home" style={linkStyle} onClick={()=>setOpen(false)}>Início</NavLink>
              <NavLink to="/pix" style={linkStyle} onClick={()=>setOpen(false)}>PIX</NavLink>
              <NavLink to="/statement" style={linkStyle} onClick={()=>setOpen(false)}>Extrato</NavLink>
              <NavLink to="/edit" style={linkStyle} onClick={()=>setOpen(false)}>Perfil</NavLink>
              <a
                onClick={()=>{ setOpen(false); logout() }}
                style={{
                  cursor:'pointer',
                  color:'#ef4444',
                  background: 'transparent',
                  border: '2px solid #ef4444',
                  padding: '8px 10px',
                  borderRadius: 8,
                  marginLeft: 8,
                  fontWeight: 700
                }}
              >
                Sair
              </a>
            </>}
            {!user && <>
              <NavLink to="/login" style={linkStyle} onClick={()=>setOpen(false)}>Entrar</NavLink>
              <NavLink to="/register" style={linkStyle} onClick={()=>setOpen(false)}>Cadastrar</NavLink>
            </>}
          </div>
        </div>
      </div>
    </nav>
  )
}
