import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api_v2'

export default function Landing(){
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadRecipes() {
      try {
        const data = await api.get('/recipes')
        setRecipes(Array.isArray(data) ? data.slice(0, 6) : [])
      } catch (err) {
        console.error('Error loading recipes:', err)
      } finally {
        setLoading(false)
      }
    }
    loadRecipes()
  }, [])

  return (
    <div>
      <section className="section">
        <div className="page-grid columns-2">
          <div className="hero-panel">
            <div className="page-header">
              <p className="section-title-small">SweetCost</p>
              <h1 className="section-title">Calculá el costo real de tus recetas de pastelería</h1>
              <p className="page-subtitle">Organizá tu recetario, calculá precios de venta y compartí tus recetas con la comunidad sin exponer tus costos.</p>
            </div>
            <div style={{display:'flex', flexWrap:'wrap', gap:'14px'}}>
              <Link to="/registro" className="btn btn-primary">Crear cuenta gratis</Link>
              <Link to="/generador" className="btn btn-secondary">Probar generador</Link>
            </div>
            <div className="footer-note" style={{marginTop:'28px'}}>
              +2.000 pasteleros ya usan SweetCost para mejorar márgenes y ahorrar tiempo en la cocina.
            </div>
          </div>
          <div className="hero-panel card-hero" style={{minHeight:'360px', display:'flex', alignItems:'center', justifyContent:'center'}}>
            <div style={{textAlign:'center', maxWidth:'320px'}}>
              <div style={{display:'inline-flex', padding:'18px', borderRadius:'28px', background:'rgba(76, 87, 169, 0.08)', marginBottom:'24px'}}>
                <span style={{fontSize:'1.75rem', color:'var(--primary)'}}>🥐</span>
              </div>
              <h2 style={{fontSize:'1.6rem', margin:'0 0 16px', color:'var(--primary)'}}>Gestioná ingredientes, costos y precios de venta desde un solo lugar.</h2>
              <p style={{color:'var(--muted)', lineHeight:'1.75'}}>Generá recetas con IA, guardá tus fórmulas y mantené tus cifras siempre actualizadas.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="main-container">
          <div className="page-header" style={{textAlign:'center', maxWidth:'760px', margin:'0 auto 36px'}}>
            <p className="section-title-small">Recetas de Ejemplo</p>
            <h2 className="section-title" style={{fontSize:'2rem'}}>Recetas probadas y optimizadas</h2>
            <p className="page-subtitle">Mira nuestras recetas de prueba con costos y márgenes calculados</p>
          </div>
          {loading ? (
            <div style={{textAlign:'center', padding:'40px'}}>
              <p className="section-copy">Cargando recetas...</p>
            </div>
          ) : recipes.length > 0 ? (
            <div className="grid grid-3">
              {recipes.map(recipe => (
                <div key={recipe.id} className="recipe-card">
                  <h3 style={{margin:'0 0 8px'}}>{recipe.title}</h3>
                  <p className="small-note" style={{margin:'0 0 12px', color:'var(--primary)', fontWeight:'700'}}>
                    📊 {recipe.ingredients ? recipe.ingredients.split(',').length : 0} ingredientes
                  </p>
                  <p style={{margin:'0 0 8px', fontSize:'0.9rem', color:'var(--muted)'}}>
                    {recipe.ingredients ? recipe.ingredients.substring(0, 60) + '...' : 'Sin datos'}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div style={{textAlign:'center', padding:'40px'}}>
              <p className="section-copy">Sin recetas disponibles</p>
            </div>
          )}
        </div>
      </section>

      <section className="section">
        <div className="main-container">
          <div className="page-header" style={{textAlign:'center', maxWidth:'760px', margin:'0 auto 36px'}}>
            <p className="section-title-small">Herramientas de la cocina</p>
            <h2 className="section-title" style={{fontSize:'2rem'}}>Todo lo que necesitás para una pastelería rentable y cálida.</h2>
          </div>
          <div className="grid grid-3">
            <div className="recipe-card">
              <div className="badge">Cálculo de costos</div>
              <h3>Control total por ingrediente</h3>
              <p>Ingresá ingredientes una sola vez y recalculá tus recetas cuando cambian los precios.</p>
            </div>
            <div className="recipe-card">
              <div className="badge">Margen inteligente</div>
              <h3>Precio de venta recomendado</h3>
              <p>Definí tu margen ideal y obtené sugerencias automáticas para cada receta.</p>
            </div>
            <div className="recipe-card">
              <div className="badge">Generador AI</div>
              <h3>Recetas nuevas al instante</h3>
              <p>Generá ideas de pastelería con texto semilla y adapta los resultados a tu estilo.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

