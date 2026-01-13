import { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { AppContent } from '../context/AppContext'

const ProtectedRoute = ({ children }) => {
  const { isLoggedin } = useContext(AppContent)
  
  if (!isLoggedin) {
    return <Navigate to="/login" replace />
  }
  
  return children
}

export default ProtectedRoute

