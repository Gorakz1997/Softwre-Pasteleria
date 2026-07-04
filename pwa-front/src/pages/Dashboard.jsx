import React, { useEffect, useState } from 'react'
import api from '../services/api_v2'
import { Link } from 'react-router-dom'

export default function Dashboard(){
  const [recipes, setRecipes] = useState([])

  useEffect(() => {
    async function load(){
      const list = await api.listMyRecipes()
      setRecipes(Array.isArray(list) ? list : [])
    }
    load()
  }, [])

  const total = recipes.length
  const totalIngredients = recipes.reduce((acc, recipe) => {
    if (!recipe.ingredients) return acc
    return acc + recipe.ingredients.split(',').filter(Boolean).length
  }, 0)
  const avgIngredients = total ? Math.round(totalIngredients / total) : 0

  return (
    <div className="section">
      <div className="page-header">
        <p className="section-title-small">Dashboard</p>
        <h1 className="page-title">Tu cocina en un vistazo</h1>
        <p className="page-subtitle">Monitoreá tus recetas, costos y productividad desde un panel sencillo.</p>
      </div>
      <div className="grid grid-3">
        <div className="stat-card">
          <p className="stat-number">{total}</p>
          <p className="stat-label">Recetas guardadas</p>
        </div>
        <div className="stat-card">
          <p className="stat-number">{avgIngredients}</p>
          <p className="stat-label">Ingredientes por receta</p>
        </div>
        <div className="stat-card">
          <p className="stat-number">{totalIngredients}</p>
          <p className="stat-label">Ingredientes registrados</p>
        </div>
      </div>
      <div className="section" style={{padding:'0'}}>
        <div className="page-header" style={{marginTop:'2.5rem'}}>
          <h2 className="page-title" style={{fontSize:'1.85rem'}}>Recetas recientes</h2>
        </div>
        <div className="grid" style={{gap:'18px'}}>
          {recipes.length === 0 ? (
            <div className="recipe-card">
              <h3>No hay recetas aún</h3>
              <p>Creá tu primera receta para empezar a ver métricas reales de tu pastelería.</p>
              <Link to="/mis_recetas" className="btn btn-primary" style={{marginTop:'18px'}}>Agregar receta</Link>
            </div>
          ) : (
            recipes.slice(0, 4).map(recipe => (
              <div key={recipe.id} className="recipe-card">
                <div style={{display:'flex', justifyContent:'space-between', gap:'14px'}}>
                  <h3>{recipe.title}</h3>
                  <span className="status-chip">{recipe.owner_id ? 'Propia' : 'Publica'}</span>
                </div>
                <p>{recipe.ingredients || 'Sin ingredientes'}</p>
                <Link to={`/recipes/${recipe.id}`} className="nav-link" style={{marginTop:'14px', display:'inline-block'}}>Ver detalle</Link>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
