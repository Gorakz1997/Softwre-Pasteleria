const db = require('./dbPromise')

async function createUser(email, passwordHash){
  const stmt = await db.runAsync('INSERT INTO users (email, password) VALUES (?,?)', [email, passwordHash])
  return { id: stmt.lastID, email }
}

async function findByEmail(email){
  return db.getAsync('SELECT id, email, password FROM users WHERE email = ?', [email])
}

async function findById(id){
  return db.getAsync('SELECT id, email FROM users WHERE id = ?', [id])
}

module.exports = { createUser, findByEmail, findById }
