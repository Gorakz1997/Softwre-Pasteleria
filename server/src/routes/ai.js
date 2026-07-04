const express = require('express')
const router = express.Router()
const ai = require('../ai_client')

router.post('/generate-recipe', async (req, res) => {
  try {
    const { contextText, seedText } = req.body || {}
    const out = await ai.generateRecipe({ contextText, seedText })
    res.json(out)
  } catch (err) {
    res.status(500).json({ error: err.message || 'AI error' })
  }
})

router.post('/analyze-recipe', async (req, res) => {
  try {
    const recipe = req.body && req.body.recipe
    if (!recipe) return res.status(400).json({ error: 'Missing recipe in body' })
    const out = await ai.analyzeRecipe({ recipeText: recipe })
    res.json(out)
  } catch (err) {
    res.status(500).json({ error: err.message || 'AI error' })
  }
})

module.exports = router
