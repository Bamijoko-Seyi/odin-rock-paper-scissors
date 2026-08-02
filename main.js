console.log("Hello World");
getComputerChoice();
getHumanChoice();

function getComputerChoice (){
    let options = ["Rock", "Paper", "Scissors"]
    selectedChoice = options[Math.floor(Math.random() * 3)]
    console.log(selectedChoice)
}

function getHumanChoice() {
    selectedChoice = prompt("Enter your selected choice:")
    console.log(selectedChoice)
}