import React, { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../services/api_v2'
import { AuthContext } from '../context/AuthContext'

export default function Registro(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const navigate = useNavigate()
  const { setUser } = useContext(AuthContext)

  async function handleSubmit(e){
    e.preventDefault()
    setError(null)
    const resp = await api.register({ email, password })
    if (resp && resp.token) {
      api.saveToken(resp.token)
      const profile = await api.me()
      setUser(profile)
      navigate('/mis_recetas')
    } else {
      setError(resp && resp.error ? resp.error : 'Registro falló')
    }
  }

  return (
    <div className="section">
      <div className="main-container">
        <div className="form-card" style={{maxWidth:'540px', margin:'0 auto'}}>
          <div className="page-header">
            <p className="section-title-small">Registrate</p>
            <h1 className="page-title">Crea tu cuenta en SweetCost</h1>
            <p className="page-subtitle">Gestioná tus recetas, costos y márgenes con una interfaz cuidada para pasteleros.</p>
          </div>
          <form className="form-card" onSubmit={handleSubmit} style={{padding:0, boxShadow:'none', border:'none'}}>
            <div className="field">
              <label className="label">Email</label>
              <input className="input" value={email} onChange={e=>setEmail(e.target.value)} type="email" placeholder="tucorreo@pasteleria.com" />
            </div>
            <div className="field">
              <label className="label">Contraseña</label>
              <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="••••••••" />
            </div>
            {error && <div className="footer-note" style={{color:'var(--error)', marginTop:'8px'}}>{error}</div>}
            <button className="btn btn-primary" type="submit" style={{width:'100%', marginTop:'20px'}}>Registrar</button>
          </form>
          <p className="footer-note" style={{textAlign:'center', marginTop:'20px'}}>
            ¿Ya tenés cuenta? <Link to="/login" style={{color:'var(--primary)', fontWeight:700}}>Entrar</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
