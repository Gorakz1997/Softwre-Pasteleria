const express = require('express')
const bcrypt = require('bcryptjs')
const { sign, requireAuth } = require('../auth')
const userModel = require('../models/user')

const router = express.Router()

router.post('/register', async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) return res.status(400).json({ error: 'Missing fields' })
    const existing = await userModel.findByEmail(email)
    if (existing) return res.status(400).json({ error: 'User exists' })
    const hashed = bcrypt.hashSync(password, 8)
    const user = await userModel.createUser(email, hashed)
    const token = sign({ id: user.id, email })
    res.json({ ok: true, token })
  } catch (err) {
    res.status(500).json({ error: 'Server error' })
  }
})

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) return res.status(400).json({ error: 'Missing fields' })
    const row = await userModel.findByEmail(email)
    if (!row) return res.status(400).json({ error: 'Invalid credentials' })
    const match = bcrypt.compareSync(password, row.password)
    if (!match) return res.status(400).json({ error: 'Invalid credentials' })
    const token = sign({ id: row.id, email: row.email })
    res.json({ ok: true, token })
  } catch (err) {
    res.status(500).json({ error: 'Server error' })
  }
})

module.exports = router

// Protected endpoint to get current user
router.get('/me', requireAuth, async (req, res) => {
  try {
    const u = await userModel.findById(req.user.id)
    if (!u) return res.status(404).json({ error: 'Not found' })
    res.json(u)
  } catch (err) {
    res.status(500).json({ error: 'Server error' })
  }
})
