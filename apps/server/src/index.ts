import express from 'express'
import { createThemeRoutes } from './routes/themes'

const app = express()
app.use(express.json())

const lockTtlMs = Number(process.env.THEME_LOCK_TTL_MS) || 10_000
app.use('/api', createThemeRoutes({ lockTtlMs }))

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

export default app
