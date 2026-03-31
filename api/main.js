import express from 'express'
import * as db from './models/pool.js'
import crypto from 'crypto'
import 'dotenv/config'

const PORT = process.env.PORT || 8080

const app = express();

app.use(express.urlencoded({ extended: true }))

app.get('/events', async (req, res) => {
  const events = await db.query("SELECT * FROM events")
  res.json(events.rows)
})

app.post('/events', async (req, res) => {
  const {
    event_type,
    source,
    payload,
    status
  } = req.body
  const result = await db.query("INSERT INTO events (id, event_type, source, payload, status) VALUES ($1, $2, $3, $4, $5", [crypto, randomUUID, event_type, source, payload, status])
})
app.listen(PORT, () => { console.log(`Server is running on PORT ${PORT}`) })
