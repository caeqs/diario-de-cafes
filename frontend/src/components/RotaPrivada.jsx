import { Navigate } from 'react-router-dom'

export function RotaPrivada({ children }) {
  const usuarioId = localStorage.getItem('usuarioId')

  if (!usuarioId) {
    return <Navigate to="/login" replace />
  }

  return children
}