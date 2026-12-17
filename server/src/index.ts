import express from 'express'

const app = express()
const port = 4000

app.get('/api/health', (_req, res) => {
    res.status(200).json({ status: 'ok' })
})


app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`)
})
