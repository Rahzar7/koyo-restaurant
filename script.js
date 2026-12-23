// Find the reservation form
const reservationForm = document.querySelector("#reservation-form");

// Find the message below the button
const reservationNote = document.querySelector(".reservation-note");


// Listen for form submissions
reservationForm.addEventListener("submit", function(event) {

    // Prevent the page from reloading
    event.preventDefault();


    // Get the user's input
    const guestName = document.querySelector("#guest-name").value;
    const reservationDate = document.querySelector("#reservation-date").value;
    const reservationTime = document.querySelector("#reservation-time").value;
    const guestNumber = document.querySelector("#guest-number").value;


    // Display a confirmation message
    reservationNote.textContent =
        `Thank you, ${guestName}! Your demo request is for ${reservationDate} at ${reservationTime} for ${guestNumber} guest(s). No actual reservation was sent.`;


    // Add a success style
    reservationNote.classList.add("reservation-success");


    // Clear the form
    reservationForm.reset();

});