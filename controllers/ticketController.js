const nodemailer = require('nodemailer')

const emailSender = (req, res) =>{
    const {email, title, rate} = req.body
   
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
        text: `You bought a ${title} for ${rate}`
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
    emailSender
}