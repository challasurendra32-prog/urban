```javascript id="v3p9lx"
// ================= FORM VALIDATION =================
const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    // Get values
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    // Email pattern
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    // Validation
    if (name === "" || email === "" || message === "") {
        showMessage("Please fill all fields!", "red");
        return;
    }

    if (!email.match(emailPattern)) {
        showMessage("Please enter a valid email!", "red");
        return;
    }

    // Success
    showMessage("Message sent successfully!", "green");

    // Reset form
    form.reset();
});

// ================= SHOW MESSAGE FUNCTION =================
function showMessage(msg, color) {
    formMessage.textContent = msg;
    formMessage.style.color = color;

    // Hide after 3 seconds
    setTimeout(() => {
        formMessage.textContent = "";
    }, 3000);
}
```
