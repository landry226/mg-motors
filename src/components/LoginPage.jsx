import { useState } from 'react'
import './LoginPage.css'

export default function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    
    if (!email || !password) {
      setError('Veuillez remplir tous les champs')
      return
    }
    
    // Validation simple - en production, connectez-vous à un serveur
    if (email.includes('@') && password.length >= 6) {
      onLogin(email)
      setError('')
    } else {
      setError('Email ou mot de passe invalide')
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <img src="/mg-logo.svg" alt="MG Motors" className="logo" />
        <h1>MG Motors</h1>
        <p className="subtitle">Luxe & Excellence</p>
        
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="votre@email.com"
              className="input"
            />
          </div>

          <div className="form-group">
            <label>Mot de passe</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="input"
            />
          </div>

          {error && <p className="error">{error}</p>}

          <button type="submit" className="login-btn">
            Connexion Exclusive
          </button>
        </form>

        <p className="footer-text">
          Accès réservé aux clients VIP
        </p>
      </div>
    </div>
  )
}
