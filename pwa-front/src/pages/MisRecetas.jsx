import React, { useEffect, useState } from 'react'
import api from '../services/api_v2'
import { Link } from 'react-router-dom'

export default function MisRecetas(){
  const [recipes, setRecipes] = useState([])
  const [title, setTitle] = useState('')
  const [ingredients, setIngredients] = useState('')
  const [instructions, setInstructions] = useState('')
  const [error, setError] = useState(null)
  const [status, setStatus] = useState(null)

  async function load(){
    const list = await api.listMyRecipes()
    setRecipes(Array.isArray(list) ? list : [])
  }

  useEffect(()=>{ load() }, [])

  async function handleCreate(e){
    e.preventDefault()
    setError(null)
    setStatus(null)
    const resp = await api.createRecipe({ title, ingredients, instructions })
    if (resp && resp.id) {
      setTitle('')
      setIngredients('')
      setInstructions('')
      setStatus('Receta creada correctamente')
      load()
    } else {
      setError(resp && resp.error ? resp.error : 'No se pudo crear')
    }
  }

  return (
    <div className="section">
      <div className="page-header">
        <p className="section-title-small">Gestión de recetas</p>
        <h1 className="page-title">Tus recetas guardadas</h1>
        <p className="page-subtitle">Crea, revisa y actualiza tus recetas con un solo clic. Todas tus fórmulas quedan accesibles desde tu perfil.</p>
      </div>
      <div className="page-grid columns-2">
        <div className="form-card">
          <h2 style={{marginTop:0}}>Nueva receta</h2>
          <div className="field">
            <label className="label">Título</label>
            <input className="input" value={title} onChange={e=>setTitle(e.target.value)} placeholder="Ej: Budín de limón" />
          </div>
          <div className="field">
            <label className="label">Ingredientes</label>
            <input className="input" value={ingredients} onChange={e=>setIngredients(e.target.value)} placeholder="harina, huevos, azúcar..." />
          </div>
          <div className="field">
            <label className="label">Instrucciones</label>
            <textarea className="textarea" value={instructions} onChange={e=>setInstructions(e.target.value)} placeholder="Mezclar, hornear..." />
          </div>
          {error && <div className="footer-note" style={{color:'var(--error)'}}>{error}</div>}
          {status && <div className="footer-note" style={{color:'var(--primary)'}}>{status}</div>}
          <button className="btn btn-primary" type="button" onClick={handleCreate} style={{width:'100%', marginTop:'18px'}}>Crear receta</button>
        </div>
        <div>
          {recipes.length === 0 ? (
            <div className="recipe-card">
              <h3>Aún no tenés recetas</h3>
              <p>Agregá tu primera receta y empezá a organizar tus costos.</p>
            </div>
          ) : (
            <div className="grid" style={{gap:'18px'}}>
              {recipes.map(r => (
                <Link key={r.id} to={`/recipes/${r.id}`} className="recipe-card" style={{textDecoration:'none', color:'inherit'}}>
                  <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', gap:'10px'}}>
                    <h3>{r.title}</h3>
                    <span className="status-chip">Propia</span>
                  </div>
                  <p>{r.ingredients}</p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
