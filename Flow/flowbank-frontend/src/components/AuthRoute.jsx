// flowbank-frontend/src/components/AuthRoute.jsx
import React from 'react'
import { Outlet, Navigate } from 'react-router-dom'
import { loadSession } from '../utils/storage'

export default function AuthRoute(){
  const user = loadSession();
  if(!user) return <Navigate to="/login" replace />
  return <Outlet />
}
