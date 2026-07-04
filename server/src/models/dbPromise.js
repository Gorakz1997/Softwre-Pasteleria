const db = require('../db')
const { promisify } = require('util')

db.runAsync = function(sql, params=[]) {
  return new Promise((resolve, reject)=>{
    db.run(sql, params, function(err){
      if (err) return reject(err)
      resolve(this)
    })
  })
}

db.getAsync = promisify(db.get.bind(db))
db.allAsync = promisify(db.all.bind(db))
db.execAsync = promisify(db.exec.bind(db))

module.exports = db
