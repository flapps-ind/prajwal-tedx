const express = require('express')
const router = express.Router()
const ticketController = require('../controllers/ticketController')

router.get('/', ticketController.getAllTickets)

router.post('/:id', ticketController.emailSender)

router.post('/', ticketController.createTicket)

router.delete('/:id', ticketController.deleteTicket)

module.exports = router