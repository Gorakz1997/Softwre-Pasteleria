const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000'

function getToken(){
  return localStorage.getItem('sc_token')
}

function authHeaders(){
  const token = getToken()
  return token ? { Authorization: `Bearer ${token}` } : {}
}

async function register(data){
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify(data)
  })
  return res.json()
}

async function login(data){
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify(data)
  })
  return res.json()
}

async function listRecipes(){
  const res = await fetch(`${API_BASE}/recipes`)
  return res.json()
}

async function listMyRecipes(){
  const res = await fetch(`${API_BASE}/recipes/mine`, {
    headers: authHeaders()
  })
  return res.json()
}

async function getRecipe(id){
  const res = await fetch(`${API_BASE}/recipes/${id}`)
  return res.json()
}

async function createRecipe(data){
  const res = await fetch(`${API_BASE}/recipes`, {
    method: 'POST',
    headers: Object.assign({'Content-Type':'application/json'}, authHeaders()),
    body: JSON.stringify(data)
  })
  return res.json()
}

function saveToken(token){
  localStorage.setItem('sc_token', token)
}

function clearToken(){
  localStorage.removeItem('sc_token')
}

async function me(){
  const token = getToken()
  if (!token) return null
  const res = await fetch(`${API_BASE}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` }
  })
  if (!res.ok) return null
  return res.json()
}

async function aiGenerate({ contextText, seedText } = {}){
  const res = await fetch(`${API_BASE}/ai/generate-recipe`, {
    method: 'POST',
    headers: Object.assign({'Content-Type':'application/json'}, authHeaders()),
    body: JSON.stringify({ contextText, seedText })
  })
  return res.json()
}

async function aiAnalyze({ recipe } = {}){
  const res = await fetch(`${API_BASE}/ai/analyze-recipe`, {
    method: 'POST',
    headers: Object.assign({'Content-Type':'application/json'}, authHeaders()),
    body: JSON.stringify({ recipe })
  })
  return res.json()
}

export default { register, login, listRecipes, listMyRecipes, getRecipe, createRecipe, saveToken, clearToken, me, aiGenerate, aiAnalyze }
