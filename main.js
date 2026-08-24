let humanScore = 0;
let computerScore  = 0;
let computerChoice = "";
let humanChoice = "";

const rockButton = document.querySelector("#rock-button");
const paperButton = document.querySelector("#paper-button");
const scissorsButton = document.querySelector("#scissors-button");
const humanScoreText = document.querySelector("#human-score-text");
const botScoreText = document.querySelector("#bot-score-text");
const descriptionText = document.querySelector("#description-text");
const humanChoiceImage = document.querySelector("#human-choice-image");
const versusImage = document.querySelector("#versus-image");
const botChoiceImage = document.querySelector("#bot-choice-image");

rockButton.addEventListener("click", () => {
    let computerChoice = getComputerChoice()
    setComputerImage(computerChoice)
    humanChoiceImage.src = `./images/rock.png`
    playRound("rock", computerChoice)
});

paperButton.addEventListener("click", () => {
    let computerChoice = getComputerChoice()
    setComputerImage(computerChoice)
    humanChoiceImage.src = `./images/paper.png`
    playRound("paper", computerChoice)
});

scissorsButton.addEventListener("click", () => {
    let computerChoice = getComputerChoice()
    setComputerImage(computerChoice)
    humanChoiceImage.src = `./images/scissors.png`
    playRound("scissors", computerChoice)
});

function setComputerImage(computerChoice){
    botChoiceImage.src = `./images/${computerChoice}.png`
}

function getComputerChoice (){
    let options = ["rock", "paper", "scissors"];
    selectedChoice = options[Math.floor(Math.random() * 3)];
    return selectedChoice;
}

function getHumanChoice() {
    selectedChoice = prompt("Enter your selected choice:");
    return selectedChoice;
}

function displayWinner(){
    if(humanScore > computerScore){
        result = "The human player wins the game!"
        descriptionText.textContent = result
        console.log(result)
    }
    else{
        result = "The bot player wins the game!"
        descriptionText.textContent = result
        console.log(result)
    }
}

function playRound(humanChoice, computerChoice){
    let result = ""
    if (humanScore >= 5 || computerScore >= 5){
        displayWinner()
        return
    }
    else{
        if (humanChoice.toLowerCase() === computerChoice.toLowerCase()){
            result = "It's a draw! No one Wins!"
            descriptionText.textContent = result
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
    }

    humanScoreText.textContent = "Current Human Score: " + humanScore
    botScoreText.textContent = "Current Bot Score: " + computerScore

    if (humanScore === 5 || computerScore === 5){
        displayWinner()
        return

    }

    descriptionText.textContent = result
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