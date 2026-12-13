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

const deleteTicket = (req, res) =>{
    const index = tickets.findIndex(ticket=> ticket.id === Number(req.params.id))
    const deletedTicket = tickets.splice(index, 1)
    res.status(200).json(deletedTicket)
}

module.exports = {
    createTicket,
    getAllTickets,
    deleteTicket
}