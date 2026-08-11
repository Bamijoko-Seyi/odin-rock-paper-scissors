let humanScore = 0;
let computerScore  = 0;
let computerChoice = "";
let humanChoice = "";

playGame()

function getComputerChoice (){
    let options = ["Rock", "Paper", "Scissors"];
    selectedChoice = options[Math.floor(Math.random() * 3)];
    return selectedChoice;
}

function getHumanChoice() {
    selectedChoice = prompt("Enter your selected choice:");
    return selectedChoice;
}

function playRound(humanChoice, computerChoice){
    let result = ""
    validChoices = ["rock","paper","scissors"]
    while (!validChoices.includes(humanChoice)){
        alert("Please enter a valid input")
        console.log("Please enter a valid input")
        humanChoice = getHumanChoice()
    }

    if (humanChoice.toLowerCase() === computerChoice.toLowerCase()){
        result = "It's a draw! No one Wins!"
        console.log(result)
        return
    }

    else if (humanChoice === "paper"){
        if (computerChoice === "rock"){
            humanScore += 1 
            result = "You win! Paper beats Rock"
        }
        else {
            computerScore += 1
            result = "You lose! Scissors beats Paper"
        }
    }

    else if (humanChoice === "rock"){
        if (computerChoice === "scissors"){
            humanScore += 1
            result = "You win! Rock beats Scissors"
        }
        else {
            computerScore += 1
            result = "You lose! Paper beats Rock"
        }
    }

    else if (humanChoice === "scissors"){
        if (computerChoice === "paper"){
            humanScore += 1
            result = "You win! Scissors beats Paper"
        }
        else {
            computerScore += 1
            result = "You lose! Rock beats Scissors"
        }
    }
    console.log(result)


}

function playGame(){
    for (i = 0; i < 5; i++){
        computerChoice = getComputerChoice();
        humanChoice = getHumanChoice();
        playRound(humanChoice, computerChoice)
    }
    if(humanChoice < computerChoice){

        alert("You lose! The computer wins the game!")
        console.log("You lose! The computer wins the game!")
    }

    else{
        alert("You win! The human wins the game!")
        console.log("You win! The human wins the game!")
    }

}