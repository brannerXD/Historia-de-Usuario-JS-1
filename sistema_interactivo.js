function start() {
    alert("Hi!");

    const names = prompt("What is your name?");

    let age = Number(prompt("What is your age?"));

    if (isNaN(age)) {
        alert("Enter a valid number please");
        return;
    }


    if (age >= 18) {
        alert(`Hello ${names}, your age is enough, be ready for big opportunities`);
    } else {
        alert(`Hello ${names}, youre underage, keep learning and enjoying the code`);
    }
}

start();