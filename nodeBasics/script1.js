const form = document.getElementById("registrationForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const termsCheckbox = document.getElementById("terms");

const togglePasswordBtn = document.getElementById("togglePassword");
const resetBtn = document.getElementById("resetBtn");
const formSuccess = document.getElementById("formSuccess");


function setValidationState(input, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (message) {
        input.classList.remove("is-valid");
        input.classList.add("is-invalid");
        errorEl.textContent = message;
        return false;
    } else {
        input.classList.remove("is-invalid");
        input.classList.add("is-valid");
        errorEl.textContent = "";
        return true;
    }
}


function validateName() {
    const value = nameInput.value.trim();
    if (value === "") {
        return setValidationState(nameInput, "nameError", "Ім'я є обов'язковим полем.");
    }
    if (value.length < 2) {
        return setValidationState(nameInput, "nameError", "Ім'я повинно містити щонайменше 2 символи.");
    }
    return setValidationState(nameInput, "nameError", "");
}

function validateEmail() {
    const value = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (value === "") {
        return setValidationState(emailInput, "emailError", "Email є обов'язковим полем.");
    }
    if (!emailPattern.test(value)) {
        return setValidationState(emailInput, "emailError", "Введіть коректну адресу електронної пошти.");
    }
    return setValidationState(emailInput, "emailError", "");
}

function validatePassword() {
    const value = passwordInput.value;
    if (value === "") {
        return setValidationState(passwordInput, "passwordError", "Пароль є обов'язковим полем.");
    }
    if (value.length < 6) {
        return setValidationState(passwordInput, "passwordError", "Пароль повинен містити щонайменше 6 символів.");
    }
    return setValidationState(passwordInput, "passwordError", "");
}

function validateConfirmPassword() {
    const value = confirmPasswordInput.value;
    if (value === "") {
        return setValidationState(confirmPasswordInput, "confirmPasswordError", "Підтвердіть пароль.");
    }
    if (value !== passwordInput.value) {
        return setValidationState(confirmPasswordInput, "confirmPasswordError", "Паролі не збігаються.");
    }
    return setValidationState(confirmPasswordInput, "confirmPasswordError", "");
}

function validateTerms() {
    const errorEl = document.getElementById("termsError");
    if (!termsCheckbox.checked) {
        errorEl.textContent = "Необхідно погодитися з умовами використання.";
        return false;
    }
    errorEl.textContent = "";
    return true;
}


nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
passwordInput.addEventListener("input", () => {
    validatePassword();
    if (confirmPasswordInput.value !== "") {
        validateConfirmPassword();
    }
});
confirmPasswordInput.addEventListener("input", validateConfirmPassword);
termsCheckbox.addEventListener("change", validateTerms);

а
nameInput.addEventListener("blur", validateName);
emailInput.addEventListener("blur", validateEmail);
passwordInput.addEventListener("blur", validatePassword);
confirmPasswordInput.addEventListener("blur", validateConfirmPassword);


togglePasswordBtn.addEventListener("click", () => {
    const isPassword = passwordInput.type === "password";
    passwordInput.type = isPassword ? "text" : "password";
    confirmPasswordInput.type = isPassword ? "text" : "password";
    togglePasswordBtn.textContent = isPassword ? "Приховати" : "Показати";
});

resetBtn.addEventListener("click", () => {
    form.reset();

    const inputs = [nameInput, emailInput, passwordInput, confirmPasswordInput];
    inputs.forEach((input) => {
        input.classList.remove("is-valid", "is-invalid");
    });

    const errorMessages = document.querySelectorAll(".error-message");
    errorMessages.forEach((el) => {
        el.textContent = "";
    });

    passwordInput.type = "password";
    confirmPasswordInput.type = "password";
    togglePasswordBtn.textContent = "Показати";

    formSuccess.textContent = "";
    formSuccess.classList.remove("visible");
});


form.addEventListener("submit", (event) => {
    event.preventDefault();

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmValid = validateConfirmPassword();
    const isTermsValid = validateTerms();

    if (isNameValid && isEmailValid && isPasswordValid && isConfirmValid && isTermsValid) {
        formSuccess.textContent = "Форму успішно заповнено!";
        formSuccess.classList.add("visible");
    } else {
        formSuccess.textContent = "";
        formSuccess.classList.remove("visible");
    }
});