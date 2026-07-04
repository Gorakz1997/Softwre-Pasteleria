import React, { useContext } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Landing from './pages/Landing'
import Registro from './pages/Registro'
import Login from './pages/Login'
import MisRecetas from './pages/MisRecetas'
import DetalleReceta from './pages/DetalleReceta'
import Dashboard from './pages/Dashboard'
import Generador from './pages/Generador'
import { AuthContext } from './context/AuthContext'

export default function App() {
  const { user, logout } = useContext(AuthContext)

  return (
    <div className="app-shell">
      <header className="header">
        <div className="header-inner">
          <div className="brand">
            <div className="brand-mark">SC</div>
            <div>
              <div className="brand-title">SweetCost</div>
              <div style={{ fontSize: 'clamp(0.7rem, 1.5vw, 0.85rem)', color: 'var(--muted)', marginTop: 2 }}>Control de recetas y costos</div>
            </div>
          </div>
          <nav className="nav-links">
            <Link className="nav-link" to="/">Inicio</Link>
            <Link className="nav-link" to="/mis_recetas">Recetas</Link>
            <Link className="nav-link" to="/dashboard">Dashboard</Link>
            <Link className="nav-link" to="/generador">Generador</Link>
          </nav>
          <div className="nav-actions">
            {user ? (
              <>
                <span className="badge" style={{ fontSize: 'clamp(0.75rem, 2vw, 0.95rem)' }}>{user.email}</span>
                <button className="btn btn-secondary" style={{ padding: 'clamp(0.7rem, 2vw, 0.95rem) clamp(1rem, 3vw, 1.75rem)', fontSize: 'clamp(0.85rem, 2vw, 1rem)' }} onClick={logout}>Cerrar</button>
              </>
            ) : (
              <Link className="btn btn-primary" style={{ padding: 'clamp(0.7rem, 2vw, 0.95rem) clamp(1rem, 3vw, 1.75rem)', fontSize: 'clamp(0.85rem, 2vw, 1rem)' }} to="/login">Iniciar</Link>
            )}
          </div>
        </div>
      </header>
      <main className="main-container">
        <Routes>
          <Route path="/" element={<Landing/>} />
          <Route path="/registro" element={<Registro/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/mis_recetas" element={<MisRecetas/>} />
          <Route path="/recipes/:id" element={<DetalleReceta/>} />
          <Route path="/dashboard" element={<Dashboard/>} />
          <Route path="/generador" element={<Generador/>} />
        </Routes>
      </main>
    </div>
  )
}
