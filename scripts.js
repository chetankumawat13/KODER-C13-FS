document.getElementById('contact-form').addEventListener('submit', function (e) {
    e.preventDefault(); // Prevent form submission

    // Get form data
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // Validate fields
    if (name && email && message) {
        document.getElementById('response-message').innerHTML = `<p>Thank you, ${name}. Your message has been received!</p>`;
        // Clear form fields
        document.getElementById('contact-form').reset();
    } else {
        document.getElementById('response-message').innerHTML = `<p style="color: red;">Please fill out all fields.</p>`;
    }
});

