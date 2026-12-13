const main = document.getElementById("main")
const backendUrl = "http://localhost:3000/api/tickets/"
const dialog = document.getElementById('email-dialog')
const cancelBtn = document.getElementById('cancel-btn')
const emailForm = document.getElementById('email-form')

let selectedTicket = null

main.addEventListener('click', (event) => {
    const button = event.target.closest('.ticket button')
    selectedTicket = {
        title: button.dataset.flavour,
        rate: button.dataset.rate
    }
    dialog.showModal()
});

cancelBtn.addEventListener('click', () => {
    dialog.close()
});

emailForm.addEventListener('submit', async(event)=>{
    event.preventDefault()
    const email = document.getElementById('user-email').value
    console.log("submitted email: ", email)

    try{
        const response = await fetch(backendUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: email,
                title: selectedTicket.title,
                rate: selectedTicket.rate
            })
        })
        if(!response.ok) throw new Error('Failed to send email')
        emailForm.reset();
        dialog.close();

    }catch(error){
        console.error(error)
        alert('something went wrong while sending the email')
    }
    

})