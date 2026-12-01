
/* =========================================
   DYNAMIC STUDENT REGISTRATION SYSTEM
   JAVASCRIPT VALIDATION
   Ayesha Shaikh - 24BSSW022
========================================= */


// =========================================
// PART 1: SELECT HTML ELEMENTS
// =========================================

const form = document.getElementById("registrationForm");

const fullName = document.getElementById("fullName");

const email = document.getElementById("email");

const phone = document.getElementById("phone");

const password = document.getElementById("password");

const confirmPassword = document.getElementById("confirmPassword");

const degree = document.getElementById("degree");

const terms = document.getElementById("terms");

const registerBtn = document.getElementById("registerBtn");


// Error Message Elements

const nameError = document.getElementById("nameError");

const emailError = document.getElementById("emailError");

const phoneError = document.getElementById("phoneError");

const passwordError = document.getElementById("passwordError");

const confirmPasswordError =
    document.getElementById("confirmPasswordError");

const degreeError = document.getElementById("degreeError");

const termsError = document.getElementById("termsError");


// Dynamic Feedback Elements

const nameCounter = document.getElementById("nameCounter");

const programFeedback = document.getElementById("programFeedback");

const result = document.getElementById("result");

const resultMessage = document.getElementById("resultMessage");

const summary = document.getElementById("summary");

const countDisplay = document.getElementById("count");


// Registration Counter

let successfulRegistrations = 0;


// =========================================
// PART 2: EVENT HANDLING
// =========================================


// 1. CLICK EVENT ON REGISTRATION BUTTON

registerBtn.addEventListener("click", function () {

    console.log("Registration button clicked!");

});


// 2. INPUT EVENT ON FULL NAME FIELD

fullName.addEventListener("input", function () {

    // Display number of entered characters

    const characters = fullName.value.length;

    nameCounter.textContent =
        "Characters entered: " + characters;

    // Validate name while typing

    validateName();

});


// 3. CHANGE EVENT ON DEGREE PROGRAM DROPDOWN

degree.addEventListener("change", function () {

    if (degree.value !== "") {

        programFeedback.textContent =
            "Selected Program: " + degree.value;

    } else {

        programFeedback.textContent = "";

    }

    validateDegree();

});


// =========================================
// PART 3: CLEAR ERRORS WHEN CORRECTED
// =========================================


// Email Input Event

email.addEventListener("input", function () {

    validateEmail();

});


// Phone Input Event

phone.addEventListener("input", function () {

    validatePhone();

});


// Password Input Event

password.addEventListener("input", function () {

    validatePassword();

    // Check confirm password again if already entered

    if (confirmPassword.value !== "") {

        validateConfirmPassword();

    }

});


// Confirm Password Input Event

confirmPassword.addEventListener("input", function () {

    validateConfirmPassword();

});


// Terms Checkbox Change Event

terms.addEventListener("change", function () {

    validateTerms();

});


// =========================================
// PART 4: VALIDATION FUNCTIONS
// =========================================


// VALIDATION 1: FULL NAME

function validateName() {

    const nameValue = fullName.value.trim();

    if (nameValue === "") {

        nameError.textContent =
            "Full name is required.";

        return false;

    }

    if (nameValue.length < 3) {

        nameError.textContent =
            "Name must contain at least 3 characters.";

        return false;

    }

    nameError.textContent = "";

    return true;

}


// VALIDATION 2: EMAIL

function validateEmail() {

    const emailValue = email.value.trim();

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailValue === "") {

        emailError.textContent =
            "Email is required.";

        return false;

    }

    if (!emailPattern.test(emailValue)) {

        emailError.textContent =
            "Enter a valid email address.";

        return false;

    }

    emailError.textContent = "";

    return true;

}


// VALIDATION 3: PHONE NUMBER

function validatePhone() {

    const phoneValue = phone.value.trim();

    const phonePattern = /^\d{11}$/;

    if (phoneValue === "") {

        phoneError.textContent =
            "Phone number is required.";

        return false;

    }

    if (!phonePattern.test(phoneValue)) {

        phoneError.textContent =
            "Phone number must contain exactly 11 digits.";

        return false;

    }

    phoneError.textContent = "";

    return true;

}


// VALIDATION 4: PASSWORD

function validatePassword() {

    if (password.value === "") {

        passwordError.textContent =
            "Password is required.";

        return false;

    }

    if (password.value.length < 8) {

        passwordError.textContent =
            "Password must contain at least 8 characters.";

        return false;

    }

    passwordError.textContent = "";

    return true;

}


// VALIDATION 5: CONFIRM PASSWORD

function validateConfirmPassword() {

    if (confirmPassword.value === "") {

        confirmPasswordError.textContent =
            "Please confirm your password.";

        return false;

    }

    if (confirmPassword.value !== password.value) {

        confirmPasswordError.textContent =
            "Passwords do not match.";

        return false;

    }

    confirmPasswordError.textContent = "";

    return true;

}


// VALIDATION 6: DEGREE PROGRAM

function validateDegree() {

    if (degree.value === "") {

        degreeError.textContent =
            "Please select a degree program.";

        return false;

    }

    degreeError.textContent = "";

    return true;

}


// VALIDATION 7: TERMS AND CONDITIONS

function validateTerms() {

    if (!terms.checked) {

        termsError.textContent =
            "You must agree to the Terms and Conditions.";

        return false;

    }

    termsError.textContent = "";

    return true;

}


// =========================================
// PART 5: FORM SUBMIT EVENT
// =========================================

form.addEventListener("submit", function (event) {

    // Prevent normal form submission and page refresh

    event.preventDefault();


    // Validate all fields

    const nameValid = validateName();

    const emailValid = validateEmail();

    const phoneValid = validatePhone();

    const passwordValid = validatePassword();

    const confirmValid = validateConfirmPassword();

    const degreeValid = validateDegree();

    const termsValid = validateTerms();


    // Check whether all fields are valid

    const isFormValid =
        nameValid &&
        emailValid &&
        phoneValid &&
        passwordValid &&
        confirmValid &&
        degreeValid &&
        termsValid;


    // Display result area

    result.style.display = "block";

    // Clear previous registration summary

    summary.replaceChildren();


    // =====================================
    // IF VALIDATION FAILS
    // =====================================

    if (!isFormValid) {

        result.className = "result failure";

        resultMessage.textContent =
            "Registration Failed! Please correct the errors in the form.";

        return;

    }


    // =====================================
    // IF VALIDATION SUCCEEDS
    // =====================================

    successfulRegistrations++;


    // Update Registration Counter

    countDisplay.textContent =
        successfulRegistrations;


    // Display Green Success Message

    result.className = "result success";

    resultMessage.textContent =
        "Registration Successful! Welcome to the University.";


    // =====================================
    // REGISTRATION SUMMARY
    // =====================================

    const summaryHeading = document.createElement("h3");

    summaryHeading.textContent =
        "Registration Summary";

    summary.appendChild(summaryHeading);


    // Student Name

    addSummaryItem(
        "Student Name",
        fullName.value.trim()
    );


    // Email

    addSummaryItem(
        "Email",
        email.value.trim()
    );


    // Degree Program

    addSummaryItem(
        "Degree Program",
        degree.value
    );


});


// =========================================
// PART 6: DISPLAY REGISTRATION SUMMARY
// =========================================

function addSummaryItem(label, value) {

    const paragraph = document.createElement("p");

    const boldText = document.createElement("strong");

    boldText.textContent = label + ": ";

    paragraph.appendChild(boldText);

    paragraph.appendChild(
        document.createTextNode(value)
    );

    summary.appendChild(paragraph);

}