import React, { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../services/api_v2'
import { AuthContext } from '../context/AuthContext'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const navigate = useNavigate()
  const { setUser } = useContext(AuthContext)

  async function handleSubmit(e){
    e.preventDefault()
    setError(null)
    const resp = await api.login({ email, password })
    if (resp && resp.token) {
      api.saveToken(resp.token)
      const profile = await api.me()
      setUser(profile)
      navigate('/mis_recetas')
    } else {
      setError(resp && resp.error ? resp.error : 'Login failed')
    }
  }

  return (
    <div className="section">
      <div className="main-container">
        <div className="form-card" style={{maxWidth:'520px', margin:'0 auto'}}>
          <div className="page-header">
            <p className="section-title-small">Bienvenido</p>
            <h1 className="page-title">Ingresá a tu cuenta</h1>
            <p className="page-subtitle">Usá tu email y contraseña para acceder a tus recetas, generar ideas y controlar tus costos.</p>
          </div>
          <form className="form-card" onSubmit={handleSubmit} style={{padding:0, boxShadow:'none', border:'none'}}>
            <div className="field">
              <label className="label">Email</label>
              <input className="input" value={email} onChange={e=>setEmail(e.target.value)} type="email" placeholder="ejemplo@pasteleria.com" />
            </div>
            <div className="field">
              <label className="label">Contraseña</label>
              <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="••••••••" />
            </div>
            {error && <div className="footer-note" style={{color:'var(--error)', marginTop:'8px'}}>{error}</div>}
            <button className="btn btn-primary" type="submit" style={{width:'100%', marginTop:'20px'}}>Entrar</button>
          </form>
          <p className="footer-note" style={{textAlign:'center', marginTop:'20px'}}>
            ¿No tenés cuenta? <Link to="/registro" style={{color:'var(--primary)', fontWeight:700}}>Crear cuenta</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
