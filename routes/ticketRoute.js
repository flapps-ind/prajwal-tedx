const express = require('express')
const router = express.Router()
const ticketController = require('../controllers/ticketController')

router.post('/', ticketController.emailSender)

module.exports = router