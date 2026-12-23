const express = require('express')
const app = express()

// get the port from env variable
const PORT = process.env.PORT || 5001

app.use(express.static('dist'))

app.get('/version', (req, res) => {
  res.send('2')
})

app.get('/health', (req, res) => {
  res.status(200).send('ok')
})

app.get('/revision', (req, res) => {
  res.send(process.env.RENDER_GIT_COMMIT || 'local')
})

const start = async () => {
  await app.listen(PORT)
  console.log(`server started on port ${PORT}`)
}

start()
