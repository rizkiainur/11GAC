// Function 1: Greeting user
function greetUser() {
    let name = document.getElementById("nameInput").value;
    let output = document.getElementById("greetingOutput");

    if (name === "") {
        output.innerHTML = "Please enter your name!";
    } else {
        output.innerHTML = "Hello, " + name + "!";
    }
}

// Function 2: Check if number is even or odd
function checkNumber() {
    let number = document.getElementById("numberInput").value;
    let output = document.getElementById("numberOutput");

    if (number === "") {
        output.innerHTML = "Please enter a number!";
    } else if (number % 2 == 0) {
        output.innerHTML = "The number is EVEN.";
    } else {
        output.innerHTML = "The number is ODD.";
    }
}