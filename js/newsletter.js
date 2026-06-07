/*
    Md Nurul Abrar | A4 Newsletter JavaScript | 2026
    This file opens the signup form and validates the required name fields.
*/

function showWelcomeMessage() {
    alert("Welcome to the Punk Records Ltd. Newsletter Signup");
}

function openNewsletterForm() {
    window.open("mn_A4_newsletter.html", "_blank", "noopener");
}

function validateNewsletterForm() {
    var firstName = document.getElementById("firstName").value.trim();
    var lastName = document.getElementById("lastName").value.trim();

    if (firstName === "") {
        alert("Please enter your First Name.");
        document.getElementById("firstName").focus();
        return false;
    }

    if (lastName === "") {
        alert("Please enter your Last Name.");
        document.getElementById("lastName").focus();
        return false;
    }

    alert("Thank you for signing up to the Punk Records Ltd. newsletter.");
    return true;
}
