function validateEmail() {

    let x = document.forms["form"]["confirmEmail"].value;
    
    if (x !== document.forms["form"]["email"].value) {
    
    alert("Emails do not match. Please enter matching Email addresses.");
    
    return false;
}
}