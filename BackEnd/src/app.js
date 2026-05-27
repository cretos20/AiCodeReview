const express = require('express');
const aiRoutes = require('./routes/ai.routes')
const cors = require('cors')

const app = express()

const defaultOrigins = ['http://localhost:5173', 'http://127.0.0.1:5173']
const allowedOrigins = (process.env.FRONTEND_URL || '')
  .split(',')
  .map(origin => origin.trim())
  .filter(Boolean)

// Configure CORS for production
const corsOptions = {
  origin: (origin, callback) => {
    const origins = allowedOrigins.length > 0 ? allowedOrigins : defaultOrigins

    if (!origin || origins.includes(origin)) {
      return callback(null, true)
    }

    return callback(new Error('Not allowed by CORS'))
  },
  optionsSuccessStatus: 200
}
app.use(cors(corsOptions))

app.use(express.json())

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).send('Something broke!')
})

app.get('/', (req, res) => {
    res.send('Hello World')
})

app.get('/health', (req, res) => {
    res.json({ status: 'ok' })
})

app.use('/ai', aiRoutes)

module.exports = app
