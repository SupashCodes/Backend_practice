require('dotenv').config()
const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
  res.send('hiteshdotcom')
})
app.get('/github', (req, res) => {
  res.send('<h1>SupashCodes</h1>')
})

app.listen(process.env.port, () => {
  console.log(`Example app listening on port ${port}`)
})