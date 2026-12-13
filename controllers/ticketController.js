const nodemailer = require('nodemailer')
const tickets = []
let id = 1

const createTicket = (req, res) =>{
    const {title, rate} = req.body
    const newTicket = {
        id: id++,
        title: title,
        rate: rate
    }
    tickets.push(newTicket)
    res.status(201).json(newTicket)
}

const getAllTickets = (req, res) =>{
    res.status(200).json(tickets)
}

const getTicketById = (id) => {
    const ticket = tickets.find(ticket=>ticket.id == Number(id))
    return ticket
}

const deleteTicket = (req, res) =>{
    const index = tickets.findIndex(ticket=> ticket.id === Number(req.params.id))
    const deletedTicket = tickets.splice(index, 1)
    res.status(200).json(deletedTicket)
}

const emailSender = (req, res) =>{
    const email = req.body.email
    const purchasedTicket = getTicketById(req.params.id)
    if (!purchasedTicket) {
        return res.status(404).json({ error: `Ticket with ID ${req.params.id} not found` });
    }
    const ticketTile = purchasedTicket.title;
    const ticketRate = purchasedTicket.rate;
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: 'mahfooz.mq@gmail.com',
            pass: process.env.EMAIL_PASS
        }
    })

    const mailOption = {
        from: 'mahfooz.mq@gmail.com',
        to: email,
        subject: 'purchased ticket',
        text: `You bought a ${ticketTile} for ${ticketRate}`
    }

    transporter.sendMail(mailOption, function(error, info){
        if(error){
            console.log(error)
            return res.status(500).send('Failed to send email: ' + error.message)
        } else {
            console.log('Email sent: ' + info.response)
            return res.status(200).send('Email sent successfully')
        }
    })
}

module.exports = {
    createTicket,
    getAllTickets,
    deleteTicket,
    emailSender
}