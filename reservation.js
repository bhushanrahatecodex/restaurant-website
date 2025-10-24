const form = document.getElementById('reservationForm');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const table = document.getElementById('table').value;
    const order = document.getElementById('order').value;

    const msg = `Reservation:%0AName: ${name}%0ATable: ${table}%0AOrder: ${order}`;
    const waLink = `https://wa.me/919999999999?text=${msg}`; // replace number with owner WhatsApp
    window.open(waLink, '_blank');
});

document.getElementById("reservationForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let people = document.getElementById("people").value;
    let date = document.getElementById("date").value;
    let time = document.getElementById("time").value;

    let msg = `
    ✅ Reservation Confirmed! <br><br>
    Name: ${name}<br>
    Phone: ${phone}<br>
    Guests: ${people}<br>
    Date: ${date}<br>
    Time: ${time}
  `;

    let confirmation = document.getElementById("confirmationMsg");
    confirmation.style.display = "block";
    confirmation.innerHTML = msg;
});



///whatsapp edition

document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("reservationForm");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        // Input values
        let name = document.getElementById("name").value.trim();
        let phone = document.getElementById("phone").value.trim();
        let people = document.getElementById("people").value.trim();
        let date = document.getElementById("date").value.trim();
        let time = document.getElementById("time").value.trim();

        // Validation
        if (!name || !phone || !people || !date || !time) {
            alert("⚠️ Please fill all fields before submitting.");
            return;
        }

        // Owner ka WhatsApp number
        let phoneNumber = "Enter your contact number";  // ✅ tumhara number with 91

        // WhatsApp message
        let url = `https://wa.me/${phoneNumber}?text=` +
            `*Reservation Details*%0A` +
            `👤 Name: ${encodeURIComponent(name)}%0A` +
            `📞 Phone: ${encodeURIComponent(phone)}%0A` +
            `👥 Guests: ${encodeURIComponent(people)}%0A` +
            `📅 Date: ${encodeURIComponent(date)}%0A` +
            `⏰ Time: ${encodeURIComponent(time)}`;

        // Open WhatsApp
        window.location.href = url;

        // Confirmation message on page
        let confirmation = document.getElementById("confirmationMsg");
        confirmation.style.display = "block";
        confirmation.innerHTML = `
            ✅ Reservation Sent! <br><br>
            Name: ${name}<br>
            Phone: ${phone}<br>
            Guests: ${people}<br>
            Date: ${date}<br>
            Time: ${time}
        `;
    });
});
