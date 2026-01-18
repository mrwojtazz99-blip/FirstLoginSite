const sendbutton = document.getElementById("send");
const username = document.getElementById("username")
const surname = document.getElementById("surname")
const age = document.getElementById("age")
const textwindow = document.getElementById("textwindow")
const form = document.getElementById("form")


form.addEventListener("submit", FormSent);


function FormSent(event) {

    event.preventDefault();

    if(username.value.trim() == ""){
        alert("You need to fill the name window");
    }else if(surname.value.trim() == ""){
        alert("You need to fill the surname window");
    }else if(age.value.trim() == ""){
        alert("You need to fill the age window");
    }else{
        alert("Your form has been sent");
        console.info(
        username.value,
        surname.value,
        age.value,
        textwindow.value
        );
    }
}