const jwt = require('jsonwebtoken')

const SECRET = process.env.JWT_SECRET || 'sweetcost_dev_secret'

function requireAuth(req, res, next){
  const auth = req.headers.authorization
  if (!auth) return res.status(401).json({ error: 'Missing Authorization header' })
  const parts = auth.split(' ')
  if (parts.length !== 2) return res.status(401).json({ error: 'Invalid Authorization header' })
  const token = parts[1]
  try {
    const payload = jwt.verify(token, SECRET)
    req.user = payload
    next()
  } catch (err) {
    return res.status(401).json({ error: 'Invalid token' })
  }
}

function sign(payload){
  return jwt.sign(payload, SECRET, { expiresIn: '7d' })
}

module.exports = { requireAuth, sign }
