import { Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import { useAuth } from './context/AuthContext'
import './App.css'

function App() {

  return (
    <Routes>
      <Route
        path="/"
        element={<LoginPage/>}
      />
    </Routes>
  )
}

export default App
