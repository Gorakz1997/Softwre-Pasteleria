const path = require('path')
const sqlite3 = require('sqlite3').verbose()

const dbFile = process.env.DB_FILE || path.join(__dirname, '..', 'db.sqlite')
const dbPath = dbFile === ':memory:'
  ? ':memory:'
  : path.isAbsolute(dbFile)
    ? dbFile
    : path.join(__dirname, '..', dbFile)

const db = new sqlite3.Database(dbPath)

module.exports = db
