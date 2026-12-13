const express = require('express')
const app = express()
const ticketRouter = require('./routes/ticketRoute')
const dotenv = require('dotenv').config()

const PORT = process.env.PORT || 3000

app.use(express.json())
app.use('/api/tickets', ticketRouter)

app.listen(PORT, ()=>{
    console.log(`Server running on port ${PORT}`)
})


