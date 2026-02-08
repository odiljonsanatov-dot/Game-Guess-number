// game with numbers
let player = prompt("Choose level from easy, medium, hard");
if(player == "easy") {
    alert("You have chosen easy level");

} else if(player == "medium") {
    alert("You have chosen medium level");

} else if(player == "hard") {
    alert("You have chosen hard level");

} else {
    alert("Invalid choice");
}

let randomNumber = Math.floor(Math.random() * 100);
while(true) {
    let guess = prompt("Enter your guess:");
    if(guess == randomNumber) {
        alert("Congratulations! You guessed the number.");
        break;
    } else if(guess < randomNumber) {
        alert("Too low! Try again.");
    } else {
        alert("Too high! Try again.");
    }
}


