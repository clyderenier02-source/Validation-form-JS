const form = document.querySelector(".form__container");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    // VALIDATION DU NOM
    const lastName = document.getElementById("lastname");
    const errorLastName = document.getElementById("error_last-name");

    if(lastName.value.length < 3) {
        errorLastName.textContent = "Le nom doit contenir au moins 3 caractères.";
        lastName.classList.add("error-input");
    }
    else {
        errorLastName.textContent = "";
        lastName.classList.remove("error-input");
    }
    // VALIDATION DU PRÉNOM
    const firstName = document.getElementById("firstname");
    const errorFirstName = document.getElementById("error_first-name");

    if(firstName.value.length < 2) {
        errorFirstName.textContent = "Le prénom doit contenir au moins 2 caractères.";
        firstName.classList.add("error-input");
    }
    else {
        errorFirstName.textContent = "";
        firstName.classList.remove("error-input");
    }
    // VALIDATION DU MAIL
    const email = document.getElementById("email");
    const errorEmail = document.getElementById("error_email");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(emailRegex.test(email.value)) {
        errorEmail.textContent = "";
        email.classList.remove("error-input");
    }
    else {
        errorEmail.textContent = "Veuillez entrer une adresse e-mail valide.";
        email.classList.add("error-input");
    }
    // VALIDATION DU MDP
    const password = document.getElementById("password");
    const errorPassword = document.getElementById("error_password");
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

    if(passwordRegex.test(password.value)) {
        errorPassword.textContent = "";
        password.classList.remove("error-input");
    }
    else {
        errorPassword.textContent = "Le mot de passe doit contenir au moins 8 caractères, une majuscule, une minuscule et un chiffre."
        password.classList.add("error-input");
    }
    // VALIDATION DE L'AGE
    const age = document.getElementById("age");
    const errorAge = document.getElementById("error_age");

    if(age.value < 18 || age.value > 99) {
        errorAge.textContent = "L'age doit etre un nombre entre 18 et 99."
        age.classList.add("error-input");
    }
    else {
        errorAge.textContent = ""
        age.classList.remove("error-input");
    }
});