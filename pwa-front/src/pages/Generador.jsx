import React, { useState, useContext } from 'react'
import api from '../services/api_v2'
import { AuthContext } from '../context/AuthContext'

export default function Generador(){
  const { user } = useContext(AuthContext)
  const [seed, setSeed] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)

  async function handleGenerate(){
    setLoading(true)
    setMessage(null)
    try{
      const out = await api.aiGenerate({ seedText: seed })
      setResult(out)
    }catch(e){
      setResult({ error: e.message })
    }finally{ setLoading(false) }
  }

  async function handleSave(){
    if (!result || !result.result || !result.result.title) {
      setMessage('No hay receta válida para guardar todavía.')
      return
    }
    const payload = {
      title: result.result.title,
      ingredients: result.result.ingredients || '',
      instructions: result.result.instructions || ''
    }
    const saved = await api.createRecipe(payload)
    if (saved && saved.id) {
      setMessage(`Receta guardada: ${saved.title}`)
    } else {
      setMessage(saved && saved.error ? saved.error : 'No se pudo guardar la receta')
    }
  }

  const recipe = result && result.result ? result.result : null

  return (
    <div className="section">
      <div className="page-header">
        <p className="section-title-small">Generador IA</p>
        <h1 className="page-title">Crea recetas nuevas en segundos</h1>
        <p className="page-subtitle">Usá una idea breve y dejá que SweetCost te proponga una receta con ingredientes e instrucciones.</p>
      </div>
      <div className="page-grid columns-2">
        <div className="form-card">
          <div className="field">
            <label className="label">Texto semilla</label>
            <input className="input" value={seed} onChange={e=>setSeed(e.target.value)} placeholder="Ej: brownie de cacao y nuez" />
          </div>
          <button className="btn btn-primary" onClick={handleGenerate} disabled={loading} style={{width:'100%', marginTop:'20px'}}>
            {loading ? 'Generando...' : 'Generar receta'}
          </button>
          {message && <p className="footer-note" style={{marginTop:'18px'}}>{message}</p>}
          <div className="footer-note" style={{marginTop:'20px'}}>
            {user ? `Sesión activa: ${user.email}` : 'Iniciá sesión para guardar las recetas generadas en tu cuenta.'}
          </div>
        </div>
        <div className="form-card">
          {result ? (
            <div>
              {result.error ? (
                <div className="footer-note" style={{color:'var(--error)'}}>Error: {result.error}</div>
              ) : (
                <>
                  <h3 style={{marginTop:0}}>{recipe?.title || 'Receta generada'}</h3>
                  <p className="small-note" style={{marginBottom:'18px'}}>Resultado obtenido en modo <strong>{result.mode}</strong></p>
                  <div style={{display:'grid', gap:'16px'}}>
                    {recipe?.ingredients && (
                      <div>
                        <strong>Ingredientes</strong>
                        <p style={{margin:'8px 0 0', color:'var(--muted)'}}>{recipe.ingredients}</p>
                      </div>
                    )}
                    {recipe?.instructions && (
                      <div>
                        <strong>Instrucciones</strong>
                        <p style={{margin:'8px 0 0', color:'var(--muted)', whiteSpace:'pre-wrap'}}>{recipe.instructions}</p>
                      </div>
                    )}
                  </div>
                  <button className="btn btn-secondary" onClick={handleSave} style={{width:'100%', marginTop:'22px'}}>Guardar como receta</button>
                </>
              )}
            </div>
          ) : (
            <div className="footer-note">Generá una receta con el botón de la izquierda y guardala en tu recetario.</div>
          )}
        </div>
      </div>
    </div>
  )
}
