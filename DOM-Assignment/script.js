
// Retrieve the three input elements.
let firstName = document.getElementById("firstNameInput");
let lastName = document.getElementById("lastNameInput");
let language = document.getElementById("languageInput");

// Retrieve the submit button.
let submitButton = document.getElementById("submitButton");

// Retrieve the three output elements.
let firstNameOutput = document.getElementById("firstNameOutput");
let lastNameOutput = document.getElementById("lastNameOutput");
let languageOutput = document.getElementById("languageOutput");

// Create a button click even
submitButton.addEventListener("click", function() {

    // Retrieve and display the entered information.
    firstNameOutput.textContent = firstName.value;
    lastNameOutput.textContent = lastName.value;
    languageOutput.textContent = language.value;

});
