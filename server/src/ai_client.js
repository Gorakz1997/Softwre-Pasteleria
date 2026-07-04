const fs = require('fs')
const path = require('path')

const OPENAI_KEY = process.env.OPENAI_API_KEY
const USE_MOCK = !OPENAI_KEY

function loadPromptFile(filename){
  try {
    const p = path.join(__dirname, '..', '..', filename)
    return fs.readFileSync(p, 'utf8')
  } catch (e) {
    return null
  }
}

// Try to load master prompt from the provided package (best-effort)
const MASTER_PROMPT = loadPromptFile('PAQUETE COMPLETO PARA IA - SWEETCOST PWA/1.PROMPT-MAESTRO-PARA-LA-IA.txt') ||
  loadPromptFile('PAQUETE COMPLETO PARA IA - SWEETCOST PWA/1.PROMPT-MAESTRO-PARA-LA-IA.TXT') ||
  "Eres un asistente que ayuda a generar recetas en formato JSON: {title, ingredients, instructions}."

async function callOpenAI(messages){
  if (!OPENAI_KEY) throw new Error('OPENAI_API_KEY not set')
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${OPENAI_KEY}`
    },
    body: JSON.stringify({
      model: 'gpt-3.5-turbo',
      messages,
      max_tokens: 800
    })
  })
  const j = await res.json()
  if (j.error) throw new Error(j.error.message || 'OpenAI error')
  const content = j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content
  return content
}

function mockGenerateFromPrompt({ seedText }){
  // Very simple deterministic mock generator
  const words = (seedText || 'Receta rápida').split(/\s+/).slice(0,3).map(w=>w.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ]/g,''))
  const title = (words.join(' ') + ' — SweetCost').trim()
  const ingredients = ['harina 200g', 'huevos 3', 'azúcar 100g'].join(',')
  const instructions = 'Mezclar los ingredientes, verter en molde y hornear 35 minutos a 180°C.'
  return { title, ingredients, instructions }
}

async function generateRecipe({ contextText, seedText }){
  // contextText: recipe / user data; seedText: optional short instruction
  if (USE_MOCK) {
    return { mode: 'mock', result: mockGenerateFromPrompt({ seedText: seedText || contextText }) }
  }

  const system = MASTER_PROMPT
  const userMsg = `Genera una receta en JSON con campos title, ingredients (coma-separados) e instructions. Context: ${contextText || ''}. Instrucción: ${seedText || ''}`
  const messages = [
    { role: 'system', content: system },
    { role: 'user', content: userMsg }
  ]
  const content = await callOpenAI(messages)
  // Try to extract JSON from the model output
  try {
    const jsonText = content.trim().match(/\{[\s\S]*\}/)
    if (jsonText) return { mode: 'openai', result: JSON.parse(jsonText[0]) }
    // fallback: attempt to parse as lines
    const lines = content.split('\n')
    const title = lines[0] || 'Receta'
    return { mode: 'openai', result: { title, ingredients: '', instructions: content } }
  } catch (e) {
    return { mode: 'openai', raw: content }
  }
}

async function analyzeRecipe({ recipeText }){
  if (USE_MOCK) {
    // Simple mock analysis: count ingredients and estimate cost mock
    const ingredients = (recipeText && recipeText.ingredients) ? recipeText.ingredients.split(',') : []
    return { mode: 'mock', analysis: { ingredientsCount: ingredients.length, suggestions: ['Revisar azúcares', 'Añadir sal al gusto'] } }
  }

  const system = 'Eres un asistente que analiza recetas y devuelve un objeto JSON con claves: difficulty, estimated_time_minutes, issues, suggestions.'
  const userMsg = `Analiza esta receta y devuelve JSON. Receta: ${JSON.stringify(recipeText)}`
  const messages = [ { role: 'system', content: system }, { role: 'user', content: userMsg } ]
  const content = await callOpenAI(messages)
  try {
    const jsonText = content.trim().match(/\{[\s\S]*\}/)
    if (jsonText) return { mode: 'openai', analysis: JSON.parse(jsonText[0]) }
    return { mode: 'openai', analysis: { raw: content } }
  } catch (e) {
    return { mode: 'openai', analysis: { error: 'parse_failed', raw: content } }
  }
}

module.exports = { generateRecipe, analyzeRecipe, USE_MOCK }
