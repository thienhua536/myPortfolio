const form = document.getElementById('form');
const playername_input = document.getElementById('subject-name');
const email_input = document.getElementById('email-input');
const password_input = document.getElementById('password-input');
const repeat_password_input = document.getElementById('repeat-password-input');
const error_message = document.getElementById('error-message');

form.addEventListener('submit', (e) => {
    let errors = [];

    if (playername_input) {
        errors = getSignupFormErrors(
            playername_input.value,
            email_input.value,
            password_input.value,
            repeat_password_input.value
        );
    } else {
        errors = getLoginFormErrors(email_input.value, password_input.value);
    }

    if (errors.length > 0) {
        e.preventDefault();
        error_message.innerText = errors.join(". ");
    } else {
        // Validation passed! Run your game.js function here instead of in HTML
        if (typeof enterLab === "function") {
            enterLab(e);
        }
    }
});

function getSignupFormErrors(playername, email, password, repeatPassword) {
    let errors = [];

    if (playername === '' || playername == null) {
        errors.push('Name is required');
        playername_input.parentElement.classList.add('incorrect');
    }
    if (email === '' || email == null) {
        errors.push('Email is required');
        email_input.parentElement.classList.add('incorrect');
    }
    if (password === '' || password == null) {
        errors.push('Password is required');
        password_input.parentElement.classList.add('incorrect');
    }
    if (password.length < 8) {
        errors.push('Password must have at least 8 characters lol'); 
        password_input.parentElement.classList.add('incorrect');
    }
     if (!/[0-9]/.test(password)) {
        errors.push('Password must have a number'); 
        password_input.parentElement.classList.add('incorrect');
    }
    if (!password.toLowerCase().includes('skibidi')) {
        errors.push('Password must have skibidi'); 
        password_input.parentElement.classList.add('incorrect');
    }
    if (password !== repeatPassword) {
        errors.push('Password does not match repeated password lol!');
        password_input.parentElement.classList.add('incorrect');
        repeat_password_input.parentElement.classList.add('incorrect');
    }
    return errors;
}
function getLoginFormErrors(email, password){
    let errors = []
    if (email === '' || email == null) {
        errors.push('Email is required');
        email_input.parentElement.classList.add('incorrect');
    }
    if (password === '' || password == null) {
        errors.push('Password is required');
        password_input.parentElement.classList.add('incorrect');
    }

    return errors;
}

const allInputs = [playername_input, email_input, password_input, repeat_password_input].filter(input => input != null);

allInputs.forEach(input => {
    input.addEventListener('input', () => {
        if (input.parentElement.classList.contains('incorrect')) {
            input.parentElement.classList.remove('incorrect');
            error_message.innerText = '';
        }
    });
});
