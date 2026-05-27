import { useState } from 'react'
import LoginPage from './components/LoginPage'
import CarCatalog from './components/CarCatalog'
import './App.css'

function App() {
  const [user, setUser] = useState(null)

  const handleLogin = (email) => {
    setUser(email)
  }

  const handleLogout = () => {
    setUser(null)
  }

  return (
    <div className="app">
      {user ? (
        <CarCatalog userEmail={user} onLogout={handleLogout} />
      ) : (
        <LoginPage onLogin={handleLogin} />
      )}
    </div>
  )
}

export default App
