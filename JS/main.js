// DECLARING VARIABLES

let submitBtn = document.getElementById("submit-button")
let fullname = document.getElementById("fullname")
let email = document.getElementById("email")
let message = document.getElementById("message")

// email regex
let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/


// FUNCTION
function validateForm(){

// EMPTY BUCKETS
let data = {}
let errors = {}


// FULL NAME
if(fullname.value.trim() !== ""){
    data.fullname = fullname.value.trim()
}
else{
    errors.fn = "Full name is missing"
}


// EMAIL
if(email.value.trim() !== ""){

    if(emailPattern.test(email.value.trim())){
        data.email = email.value.trim()
    }

    else{
        errors.em = "Email is invalid"
    }

}
else{
    errors.em = "Email is missing"
}


// MESSAGE
if(message.value.trim() !== ""){
    data.message = message.value.trim()
}
else{
    errors.msg = "Message name is missing"
}


// FEEDBACK
if(Object.keys(errors).length > 0){

    console.log("ERRORS", errors)

}
else{

    console.log("COLLECTED DATA", data)

    fullname.value = ""
    email.value = ""
    message.value = ""

}

}


// EVENT
submitBtn.addEventListener("click", validateForm)