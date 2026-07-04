process.env.DB_FILE = ':memory:'
process.env.JWT_SECRET = 'test_secret'

const request = require('supertest')
const app = require('../src/app')

let token
let recipeId

describe('SweetCost API', () => {
  it('returns empty recipe list initially', async () => {
    const res = await request(app).get('/recipes')
    expect(res.statusCode).toBe(200)
    expect(Array.isArray(res.body)).toBe(true)
    expect(res.body).toHaveLength(0)
  })

  it('rejects register with missing fields', async () => {
    const res = await request(app).post('/auth/register').send({ email: 'a@a.com' })
    expect(res.statusCode).toBe(400)
    expect(res.body.error).toBe('Missing fields')
  })

  it('registers a new user and returns a token', async () => {
    const res = await request(app).post('/auth/register').send({ email: 'test@example.com', password: 'password123' })
    expect(res.statusCode).toBe(200)
    expect(res.body.ok).toBe(true)
    expect(typeof res.body.token).toBe('string')
    token = res.body.token
  })

  it('logs in with valid credentials', async () => {
    const res = await request(app).post('/auth/login').send({ email: 'test@example.com', password: 'password123' })
    expect(res.statusCode).toBe(200)
    expect(res.body.ok).toBe(true)
    expect(typeof res.body.token).toBe('string')
  })

  it('returns current user with Authorization header', async () => {
    const res = await request(app).get('/auth/me').set('Authorization', `Bearer ${token}`)
    expect(res.statusCode).toBe(200)
    expect(res.body.email).toBe('test@example.com')
  })

  it('forbids recipe creation without token', async () => {
    const res = await request(app).post('/recipes').send({ title: 'Test' })
    expect(res.statusCode).toBe(401)
  })

  it('creates a recipe with a valid token', async () => {
    const res = await request(app)
      .post('/recipes')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Pastel de prueba', ingredients: 'harina, huevos', instructions: 'Mezclar y hornear' })

    expect(res.statusCode).toBe(201)
    expect(res.body.title).toBe('Pastel de prueba')
    expect(typeof res.body.id).toBe('number')
    recipeId = res.body.id
  })

  it('returns the created recipe by id', async () => {
    const res = await request(app).get(`/recipes/${recipeId}`)
    expect(res.statusCode).toBe(200)
    expect(res.body.title).toBe('Pastel de prueba')
  })

  it('returns own recipes for authenticated user', async () => {
    const res = await request(app).get('/recipes/mine').set('Authorization', `Bearer ${token}`)
    expect(res.statusCode).toBe(200)
    expect(Array.isArray(res.body)).toBe(true)
    expect(res.body.length).toBeGreaterThanOrEqual(1)
    expect(res.body[0].title).toBe('Pastel de prueba')
  })
})
