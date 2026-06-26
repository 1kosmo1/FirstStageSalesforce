const form = document.querySelector('form');
const companyInput = document.getElementById('company');
const fnameInput = document.getElementById('first_name');
const lnameInput = document.getElementById('last_name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');

function validateCompany(){
    let text = companyInput.value;
    const error = document.getElementById('error_company');
    const companyRegex = /^[a-zA-Z]+$/;


    if(!companyRegex.test(text)){
        error.innerHTML = "The company name is incorrect.";
        return false
    }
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
    const emailRegex = /^[a-zA-Z0-9]+@(gmail|outlook|hotmail|yahoo|icloud|zoho)\.com$/;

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
    const nameRegex = /^[a-zA-Z]+$/;

    if(text === ''){
        error.innerHTML = 'This field is required';
        return false;
    }
    if(!nameRegex.test(text)){
        error.innerHTML = 'The field format is incorrect.';
        return false;
    }

    error.textContent = '';
    return true;
}
function validateLName(){
    let text = lnameInput.value;
    const error = document.getElementById('error_lname');
    const nameRegex = /^[a-zA-Z]+$/;

    if(text === ''){
        error.innerHTML = 'This field is required';
        return false;
    }
    if(!nameRegex.test(text)){
        error.innerHTML = 'The field format is incorrect.';
        return false;
    }

    error.textContent = '';
    return true;
}

function validateCaptcha() {
    var response = grecaptcha.getResponse();
    
    if (response.length === 0) {
        alert('Please pass the captcha!');
        return false;
    }
    
    return true;
}

lnameInput.addEventListener('input',validateLName);
fnameInput.addEventListener('input',validateFName);
phoneInput.addEventListener('input',validatePhone);
emailInput.addEventListener('input',validateEmail);
companyInput.addEventListener('input',validateCompany);

document.addEventListener('submit', event => {
    if(!validateCompany() || !validateFName() || !validateLName() || !validateEmail() || !validatePhone() || !validateFName()  || !validateCaptcha()){
        event.preventDefault();
    }
    
});