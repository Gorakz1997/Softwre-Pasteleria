import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import api from '../services/api_v2'

export default function DetalleReceta(){
  const { id } = useParams()
  const [recipe, setRecipe] = useState(null)

  useEffect(()=>{
    async function load(){
      const r = await api.getRecipe(id)
      setRecipe(r)
    }
    load()
  }, [id])

  if (!recipe) return <div className="section"><div className="main-container">Cargando receta...</div></div>

  return (
    <div className="section">
      <div className="main-container">
        <div className="page-header">
          <p className="section-title-small">Detalle de receta</p>
          <h1 className="page-title">{recipe.title}</h1>
          <p className="page-subtitle">Revisá los ingredientes y pasos para preparar esta receta.</p>
        </div>
        <div className="recipe-card">
          <div style={{display:'grid', gap:'18px'}}>
            <div>
              <h3>Ingredientes</h3>
              <p>{recipe.ingredients || 'No hay ingredientes registrados.'}</p>
            </div>
            <div>
              <h3>Instrucciones</h3>
              <p style={{whiteSpace:'pre-wrap'}}>{recipe.instructions || 'No hay instrucciones registradas.'}</p>
            </div>
          </div>
        </div>
        <div style={{marginTop:'24px'}}>
          <Link to="/mis_recetas" className="btn btn-secondary">Volver a mis recetas</Link>
        </div>
      </div>
    </div>
  )
}
