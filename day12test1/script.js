//form
const form = document.querySelector("#signupForm");
const success = document.querySelector("#success");
//name
const nameInput = document.querySelector("#name");
const nameError = document.querySelector("#nameError");
//email
const emailInput = document.querySelector("#email");
const emailError = document.querySelector("#emailError");
//phone
const phoneInput = document.querySelector("#phone");
const phoneError = document.querySelector("#phoneError");
//password
const passwordInput = document.querySelector("#password");
const passwordError = document.querySelector("#passwordError");
//confirm
const confirmInput = document.querySelector("#confirm");
const confirmError = document.querySelector("#confirmError");
//option
const cityInput = document.querySelector("#city");
const cityError = document.querySelector("#cityError");
//radio
const memberInput = document.querySelector('input[name="member"]');
const memberError = document.querySelector("#memberError");
//checked
const agreeInput = document.querySelector("#agree");
const agreeError = document.querySelector("#agreeError");
//email check
function isValidEmail(email) {
    const at = email.indexOf("@");
    const dot = email.lastIndexOf(".");
    return at > 0 &&
        at === email.lastIndexOf("@") &&
        dot > at + 1 &&
        dot < email.length - 1 &&
        !email.includes("");
}
form.addEventListener("submit", function (event) {
    event.preventDefault();
    console.log("submitted");
    let isValid = true;
    //name
    const name = nameInput.value.trim();
    if (name === "") {
        setError(nameInput, nameError, "please enter your name");
        isValid = false;
    } else {
        clearError(nameInput, nameError);
    }
    //email
    const email = emailInput.value.trim();
    if (email === " ") {
        setError(emailInput, emailError, "Please enter your email");
        isValid = false;
    } else if (!isValidEmail(email)) {
        setError(emailInput, emailError, "Enter a valid email ");
        isValid = false;
    } else {
        clearError(emailInput, emailError);
    }

    console.log("ravi@mail.com:", isValidEmail("ravi@mail.com"));      // true
    console.log("ravi.mail.com:", isValidEmail("ravi.mail.com"));      // false
    console.log("@mail.com:", isValidEmail("@mail.com"));              // false
    console.log("ravi@.com:", isValidEmail("ravi@.com"));              // false
    console.log("ravi@mail.:", isValidEmail("ravi@mail."));            // false
    console.log("ra vi@mail.com:", isValidEmail("ra vi@mail.com"));    // false
    //phone
    const phone = phoneInput.value.trim();
    if (phone.length !== 10 || isNaN(phone)) {
        setError(phoneInput, phoneError, "Enter a valid number");
        isValid = false;
    } else {
        clearError(phoneInput, phoneError);
    }
    //password
    const password = passwordInput.value;
    if (password.length < 6) {
        setError(passwordInput, passwordError, "Enter a valid Password");
        isValid = false;
    } else {
        clearError(passwordInput, passwordError);
    }
    //confirm
    const confirm = confirmInput.value;
    if (confirm !== password) {
        setError(confirmInput, confirmError, "Password doesn't match");
        isValid = false;
    } else {
        clearError(confirmInput, confirmError);
    }
    //city options
    const city = cityInput.value;
    if (city.value === "") {
        setError(cityInput, cityError, "Choose a city");
        isValid = false;
    } else {
        clearError(cityInput, cityError);
    }
    //radio
    const member =document.querySelector('input[name="member"]:checked');
    if (member === "") {
        setError(memberInput, memberError, "Choose Yes or No");
        isValid = false;
    } else {
        clearError(memberInput, memberError);
    }
    //checked
    if (!agreeInput.checked) {
        setError(agreeInput, agreeError, "You must agree to rules");
        isValid = false;
    } else {
        clearError(agreeInput, agreeError);
    }
    if (isValid) {
        success.textContent = "Registration successful";
        form.reset();
    } else {
        success.textContent = "";
    }
});
//blur
nameInput.addEventListener("blur", function () {
    if (nameInput.value.trim() === "") {
        setError(nameInput, nameError, "Please enter your name.");
    } else {
        clearError(nameInput, nameError);
    }
});

//error
function setError(input, errorBox, message) {
    errorBox.textContent = message;
    input.classList.add("invalid");
}

function clearError(input, errorBox) {
    errorBox.textContent = "";
    input.classList.remove("invalid");
}
