console.log("Hello World");
getComputerChoice();

function getComputerChoice (){
    let options = ["Rock", "Paper", "Scissors"]
    selectedChoice = options[Math.floor(Math.random() * 3)]
    console.log(selectedChoice)
}