// flowbank-frontend/src/App.jsx
import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './components/Login'
import Register from './components/Register'
import Home from './components/Home'
import EditUser from './components/EditUser'
import Pix from './components/Pix'
import StatementFull from './components/StatementFull'
import { loadSession } from './utils/storage'
import AuthRoute from './components/AuthRoute'

export default function App(){
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        <Route element={<AuthRoute />}>
          <Route path="/home" element={<Home/>} />
          <Route path="/edit" element={<EditUser/>} />
          <Route path="/pix" element={<Pix/>} />
          <Route path="/statement" element={<StatementFull/>} />
        </Route>
        <Route path="*" element={<div className="card center">Página não encontrada</div>} />
      </Routes>
    </div>
  )
}
