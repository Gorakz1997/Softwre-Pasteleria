const express = require('express')
const cors = require('cors')
const initDb = require('./init_db')

const authRoutes = require('./routes/auth')
const recipeRoutes = require('./routes/recipes')
const aiRoutes = require('./routes/ai')

const app = express()
app.use(cors())
app.use(express.json())

app.use('/auth', authRoutes)
app.use('/recipes', recipeRoutes)
app.use('/ai', aiRoutes)

initDb()

module.exports = app
