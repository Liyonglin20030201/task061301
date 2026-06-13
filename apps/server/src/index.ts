import express from 'express'
import { createThemeRoutes } from './routes/themes'

const app = express()
app.use(express.json())
app.use('/api', createThemeRoutes())

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

export default app
