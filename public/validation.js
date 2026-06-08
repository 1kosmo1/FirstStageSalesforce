const form = document.querySelector('form');
const companyInput = document.getElementById('company');
const fnameInput = document.getElementById('first_name');
const lnameInput = document.getElementById('last_name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');

function validateCompany(){
    let text = companyInput.value;
    const error = document.getElementById('error_company');

    if(text === ''){
        error.innerHTML = 'This field is required!';
        return false;
    }

    if(text.length < 2){
        error.innerHTML = 'Please, enter more than 2 characters.';
        return false
    }

    error.textContent = '';
    return true;
}

function validateEmail(){
    let text = emailInput.value;
    const error = document.getElementById('error_email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(text === ''){
        error.innerHTML = 'This field is required';
        return false;
    }
    if(!emailRegex.test(text)){
        error.innerHTML = "The email format is incorrect.";
        return false
    }

    error.textContent = '';
    return true;
}

function validatePhone(){
    let text = phoneInput.value;
    const error = document.getElementById('error_phone');
    const phoneRegex = /^[\d\s\(\)\-\+]{7,18}$/;

    if(text === ''){
        error.innerHTML = 'This field is required';
        return false;
    }
    if(!phoneRegex.test(text)){
        error.innerHTML = 'The phone format is incorrect.';
        return false;
    }

    error.textContent = '';
    return true;
}
function validateFName(){
    let text = fnameInput.value;
    const error = document.getElementById('error_fname');
    const nameRegex = /^[a-zA-Zа-яА-ЯёЁ]$/;

    if(text === ''){
        error.innerHTML = 'This field is required';
        return false;
    }
    if(nameRegex.test(text)){
        error.innerHTML = 'The field format is incorrect.';
        return false;
    }

    error.textContent = '';
    return true;
}
function validateLName(){
    let text = lnameInput.value;
    const error = document.getElementById('error_lname');
    const nameRegex = /^[a-zA-Zа-яА-ЯёЁ]$/;

    if(text === ''){
        error.innerHTML = 'This field is required';
        return false;
    }
    if(nameRegex.test(text)){
        error.innerHTML = 'The field format is incorrect.';
        return false;
    }

    error.textContent = '';
    return true;
}

lnameInput.addEventListener('input',validateLName);
fnameInput.addEventListener('input',validateFName);
phoneInput.addEventListener('input',validatePhone);
emailInput.addEventListener('input',validateEmail);
companyInput.addEventListener('input',validateCompany);

document.addEventListener('submit', event => {
    if(!validateCompany() || !validateFName() || !validateLName() || !validateEmail() || !validatePhone() || !validateFName() ){
        event.preventDefault();
    }
    
});