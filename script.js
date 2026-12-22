// Variables
let portfolioName = "My Portfolio";

console.log("Welcome to " + portfolioName);

// Array
let skills = ["HTML", "CSS", "JavaScript", "Java", "Python"];

// Loop
for (let i = 0; i < skills.length; i++) {
    console.log(skills[i]);
}

// Function
function showMessage() {
    console.log("Welcome to my personal portfolio!");
}

showMessage();

// DOM Manipulation and Form Validation
const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    let formMessage = document.getElementById("formMessage");

    if (name === "" || email === "" || message === "") {
        formMessage.textContent = "Please fill all fields.";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        formMessage.textContent = "Please enter a valid email.";
        return;
    }

    formMessage.textContent =
        "Thank you, " + name + "! Your form is validated.";

    form.reset();
});