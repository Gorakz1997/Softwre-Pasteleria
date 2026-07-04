const express = require('express')
const { requireAuth } = require('../auth')
const recipeModel = require('../models/recipe')

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const rows = await recipeModel.getAll()
    res.json(rows)
  } catch (err) {
    res.status(500).json({ error: 'DB error' })
  }
})

// GET /recipes/mine - recipes owned by authenticated user
router.get('/mine', requireAuth, async (req, res) => {
  try {
    const rows = await recipeModel.getByOwner(req.user.id)
    res.json(rows)
  } catch (err) {
    res.status(500).json({ error: 'DB error' })
  }
})

router.get('/:id', async (req, res) => {
  try {
    const row = await recipeModel.getById(req.params.id)
    if (!row) return res.status(404).json({ error: 'Not found' })
    res.json(row)
  } catch (err) {
    res.status(500).json({ error: 'DB error' })
  }
})

router.post('/', requireAuth, async (req, res) => {
  try {
    const { title, ingredients, instructions } = req.body
    if (!title) return res.status(400).json({ error: 'Missing title' })
    const created = await recipeModel.createRecipe({ title, ingredients, instructions, owner_id: req.user.id })
    res.status(201).json(created)
  } catch (err) {
    res.status(500).json({ error: 'DB error' })
  }
})

// POST /recipes/seed - Load test recipes from recetaPrueba/recetas.json
router.post('/seed/load', requireAuth, async (req, res) => {
  try {
    const fs = require('fs')
    const path = require('path')
    
    // Read the test recipes file
    const recipesPath = path.join(__dirname, '../../..', 'recetaPrueba', 'recetas.json')
    
    if (!fs.existsSync(recipesPath)) {
      return res.status(404).json({ error: 'recetas.json not found' })
    }
    
    const recipesData = JSON.parse(fs.readFileSync(recipesPath, 'utf-8'))
    const loaded = []
    const errors = []
    
    // Create each recipe
    for (const receta of recipesData) {
      try {
        const created = await recipeModel.createRecipe({
          title: receta.title,
          ingredients: receta.ingredients,
          instructions: receta.instructions,
          owner_id: req.user.id
        })
        loaded.push({ id: created.id, title: created.title })
      } catch (err) {
        errors.push({ recipe: receta.title, error: err.message })
      }
    }
    
    res.json({
      success: true,
      message: `${loaded.length} recipes loaded successfully`,
      loaded: loaded,
      errors: errors.length > 0 ? errors : undefined,
      total: recipesData.length
    })
  } catch (err) {
    res.status(500).json({ error: 'Failed to load recipes: ' + err.message })
  }
})

module.exports = router
