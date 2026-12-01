
/* =========================================
   DYNAMIC STUDENT REGISTRATION SYSTEM

   Student: AYESHA SHAIKH
   Roll No: 24BSSW022

   TASK 1: FORM VALIDATION AND EVENT HANDLING
   TASK 2: REMAINING CHARACTER COUNTER
========================================= */


// =========================================
// PART 1: SELECT HTML ELEMENTS
// =========================================


// Form Elements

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

const nameRemaining = document.getElementById("nameRemaining");

const programFeedback = document.getElementById("programFeedback");


// Registration Result Elements

const result = document.getElementById("result");

const resultMessage = document.getElementById("resultMessage");

const summary = document.getElementById("summary");

const countDisplay = document.getElementById("count");


// =========================================
// TASK 2: MAXIMUM NAME CHARACTER LIMIT
// =========================================

const MAX_NAME_LENGTH = 30;


// =========================================
// REGISTRATION SUCCESS COUNTER
// =========================================

let successfulRegistrations = 0;


// =========================================
// PART 2: EVENT HANDLING
// =========================================


// EVENT 1: CLICK EVENT ON REGISTRATION BUTTON

registerBtn.addEventListener("click", function () {

    console.log("Registration button clicked!");

});


// EVENT 2: INPUT EVENT ON FULL NAME FIELD

fullName.addEventListener("input", function () {

    // Calculate entered characters

    const characters = fullName.value.length;

    // Display entered characters

    nameCounter.textContent =
        "Characters entered: " + characters;

    // TASK 2: Update remaining characters

    updateRemainingCharacters();

    // Validate the name

    validateName();

});


// EVENT 3: CHANGE EVENT ON DEGREE PROGRAM DROPDOWN

degree.addEventListener("change", function () {

    if (degree.value !== "") {

        programFeedback.textContent =
            "Selected Program: " + degree.value;

    } else {

        programFeedback.textContent = "";

    }

    // Validate degree selection

    validateDegree();

});


// =========================================
// PART 3: CLEAR ERRORS WHEN INPUT IS CORRECTED
// =========================================


// EMAIL INPUT EVENT

email.addEventListener("input", function () {

    validateEmail();

});


// PHONE INPUT EVENT

phone.addEventListener("input", function () {

    validatePhone();

});


// PASSWORD INPUT EVENT

password.addEventListener("input", function () {

    validatePassword();

    // Check confirmation whenever password changes

    if (confirmPassword.value !== "") {

        validateConfirmPassword();

    }

});


// CONFIRM PASSWORD INPUT EVENT

confirmPassword.addEventListener("input", function () {

    validateConfirmPassword();

});


// TERMS CHECKBOX CHANGE EVENT

terms.addEventListener("change", function () {

    validateTerms();

});


// =========================================
// PART 4: TASK 2 - REMAINING CHARACTER FUNCTION
// =========================================

function updateRemainingCharacters() {

    // Calculate remaining characters

    const remaining = Math.max(
        0,
        MAX_NAME_LENGTH - fullName.value.length
    );

    // Display remaining characters dynamically

    nameRemaining.textContent =
        "Remaining characters: " + remaining;

}


// Display initial character count when page loads

updateRemainingCharacters();


// =========================================
// PART 5: FIELD VALIDATION FUNCTIONS
// =========================================


// VALIDATION 1: FULL NAME

function validateName() {

    const nameValue = fullName.value.trim();


    // Check empty name

    if (nameValue === "") {

        nameError.textContent =
            "Full name is required.";

        return false;

    }


    // Check maximum character limit

    if (fullName.value.length > MAX_NAME_LENGTH) {

        nameError.textContent =
            "Full name cannot exceed 30 characters.";

        return false;

    }


    // Check minimum character limit

    if (nameValue.length < 3) {

        nameError.textContent =
            "Name must contain at least 3 characters.";

        return false;

    }


    // Clear error if valid

    nameError.textContent = "";

    return true;

}


// VALIDATION 2: EMAIL

function validateEmail() {

    const emailValue = email.value.trim();

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    // Check empty email

    if (emailValue === "") {

        emailError.textContent =
            "Email is required.";

        return false;

    }


    // Check email format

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


    // Check empty phone number

    if (phoneValue === "") {

        phoneError.textContent =
            "Phone number is required.";

        return false;

    }


    // Check exactly 11 digits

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


    // Check empty password

    if (password.value === "") {

        passwordError.textContent =
            "Password is required.";

        return false;

    }


    // Check minimum 8 characters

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


    // Check empty confirmation

    if (confirmPassword.value === "") {

        confirmPasswordError.textContent =
            "Please confirm your password.";

        return false;

    }


    // Compare both passwords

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


    // Check if a program is selected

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


    // Check checkbox selection

    if (!terms.checked) {

        termsError.textContent =
            "You must agree to the Terms and Conditions.";

        return false;

    }


    termsError.textContent = "";

    return true;

}


// =========================================
// PART 6: FORM SUBMIT EVENT
// =========================================

form.addEventListener("submit", function (event) {


    // Prevent normal form submission and page refresh

    event.preventDefault();


    // Validate all seven fields

    const nameValid = validateName();

    const emailValid = validateEmail();

    const phoneValid = validatePhone();

    const passwordValid = validatePassword();

    const confirmValid = validateConfirmPassword();

    const degreeValid = validateDegree();

    const termsValid = validateTerms();


    // Check whether every validation passes

    const isFormValid =
        nameValid &&
        emailValid &&
        phoneValid &&
        passwordValid &&
        confirmValid &&
        degreeValid &&
        termsValid;


    // Display registration result area

    result.style.display = "block";


    // Remove any previous registration summary

    summary.replaceChildren();


    // =====================================
    // CASE 1: VALIDATION FAILED
    // =====================================

    if (!isFormValid) {

        result.className = "result failure";

        resultMessage.textContent =
            "Registration Failed! Please correct the errors in the form.";

        return;

    }


    // =====================================
    // CASE 2: VALIDATION SUCCESSFUL
    // =====================================


    // Increment successful registration counter

    successfulRegistrations++;


    // Update counter on webpage

    countDisplay.textContent =
        successfulRegistrations;


    // Apply green success styling

    result.className = "result success";


    // Display success message

    resultMessage.textContent =
        "Registration Successful! Welcome to the University.";


    // =====================================
    // DISPLAY REGISTRATION SUMMARY
    // =====================================


    // Summary Heading

    const summaryHeading = document.createElement("h3");

    summaryHeading.textContent =
        "Registration Summary";

    summary.appendChild(summaryHeading);


    // Display Student Name

    addSummaryItem(
        "Student Name",
        fullName.value.trim()
    );


    // Display Email

    addSummaryItem(
        "Email",
        email.value.trim()
    );


    // Display Degree Program

    addSummaryItem(
        "Degree Program",
        degree.value
    );


});


// =========================================
// PART 7: REGISTRATION SUMMARY FUNCTION
// =========================================

function addSummaryItem(label, value) {

    // Create paragraph element

    const paragraph = document.createElement("p");


    // Create bold label

    const boldText = document.createElement("strong");

    boldText.textContent = label + ": ";


    // Add label and value safely

    paragraph.appendChild(boldText);

    paragraph.appendChild(
        document.createTextNode(value)
    );


    // Add paragraph to summary

    summary.appendChild(paragraph);

}