let humanScore = 0
let computerScore = 0

function getComputerChoice() {
    let num = Math.floor((Math.random() * 3))
    if (num === 0) {
        return "rock"
    } else if (num === 1) {
        return "paper"
    } else  {
        return "scissors"
    }
}

function getHumanChoice() {
    let choice = prompt("What do you choose? (rock/paper/scissors) ")
    return choice.toLowerCase()
}

function playRound(humChoice, CompChoice) {
    if (humChoice === CompChoice) {
        return ("Tie! no-one gets points. Computer choice: " + CompChoice)
    } else if ((humChoice === "rock" && (CompChoice === "scissors")) || (humChoice === "paper" && (CompChoice === "rock")) || (humChoice === "scissors" && (CompChoice === "paper"))) {
        humanScore += 1
        return ("You won! +1 point to you! Computer choice: " + CompChoice)
    } else {
        computerScore += 1
        return ("Uh-oh, you lost: +1 point to the bot. Computer choice: " + CompChoice)
    }
}

function playGame() {
    for (let i = 0; i < 5; i++) {
        console.log(playRound(getHumanChoice(), getComputerChoice()))
    }
    if (humanScore > computerScore) {
        console.log("You won! your score: " + humanScore + " Bot score: " + computerScore)
    } else if (humanScore < computerScore) {
        console.log("Welp, you lost. your score: " + humanScore + " Bot score: " + computerScore + " Better luck next time!")
    } else {
        console.log("Losers, it was a tie. your score: " + humanScore + " Bot score: " + computerScore + " Try getting good next time")
    }
}

playGame()