const db = require('./dbPromise')

async function createRecipe({ title, ingredients = '', instructions = '', owner_id = null }){
  const stmt = await db.runAsync(
    'INSERT INTO recipes (title, ingredients, instructions, owner_id) VALUES (?,?,?,?)',
    [title, ingredients, instructions, owner_id]
  )
  const row = await db.getAsync('SELECT id, title, ingredients, instructions, owner_id, created_at FROM recipes WHERE id = ?', [stmt.lastID])
  return row
}

async function getAll(){
  return db.allAsync('SELECT id, title, ingredients, instructions, owner_id, created_at FROM recipes ORDER BY created_at DESC')
}

async function getById(id){
  return db.getAsync('SELECT id, title, ingredients, instructions, owner_id, created_at FROM recipes WHERE id = ?', [id])
}

async function getByOwner(owner_id){
  return db.allAsync('SELECT id, title, ingredients, instructions, owner_id, created_at FROM recipes WHERE owner_id = ? ORDER BY created_at DESC', [owner_id])
}

module.exports = { createRecipe, getAll, getById, getByOwner }
