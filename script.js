let humanScore = 0
let computerScore = 0

const body = document.querySelector("body")
const rockBtn = document.createElement("button")
rockBtn.textContent = "rock"
const paperBtn = document.createElement("button")
paperBtn.textContent = "paper"
const scissorsBtn = document.createElement("button")
scissorsBtn.textContent = "scissors"

const info = document.createElement("div")
info.style.padding = "8px"
info.textContent = "Details go here"
const results = document.createElement("div")
results.textContent = "Human score: \n AI score: "
results.style.padding = "8px"

body.appendChild(rockBtn)
body.appendChild(paperBtn)
body.appendChild(scissorsBtn)
body.appendChild(info)
body.appendChild(results)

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

function playRound(event) {
    const humChoice = event.target.textContent;
    const CompChoice = getComputerChoice();
    if (humChoice === "rock") {
        console.log("rock chosen")
    }
    if (humChoice === "paper") {
        console.log("paper chosen")
    }
    if (humChoice === "scissors") {
        console.log("scissors chosen")
    }
    if (humChoice === CompChoice) {
        info.textContent = ("Tie! no-one gets points. Computer choice: " + CompChoice)
    } else if ((humChoice === "rock" && (CompChoice === "scissors")) || (humChoice === "paper" && (CompChoice === "rock")) || (humChoice === "scissors" && (CompChoice === "paper"))) {
        humanScore += 1

        info.textContent = ("You won! +1 point to you! Computer choice: " + CompChoice)
    } else {
        computerScore += 1
        info.textContent = ("Uh-oh, you lost: +1 point to the bot. Computer choice: " + CompChoice)
    }
    console.log(`Human score: ${humanScore}`)
    console.log(`Bot score: ${computerScore}`)
    results.textContent = `Human score: ${humanScore} \n AI score: ${computerScore}`
    if (humanScore === 5) {
        info.textContent = "Well done, you beat the AI this game, play again?"
        humanScore = 0
        computerScore = 0
    } 
    else if (computerScore === 5) {
        info.textContent = "Welp, you lost. Try to beat the bot and play again?"
        humanScore = 0
        computerScore = 0
    }
}

// function playGame() {
//         console.log(playRound(getHumanChoice(), getComputerChoice()))
//     }
//     if (humanScore > computerScore) {
//         console.log("You won! your score: " + humanScore + " Bot score: " + computerScore)
//     } else if (humanScore < computerScore) {
//         console.log("Welp, you lost. your score: " + humanScore + " Bot score: " + computerScore + " Better luck next time!")
//     } else {
//         console.log("Losers, it was a tie. your score: " + humanScore + " Bot score: " + computerScore + " Try getting good next time")
//     }


rockBtn.addEventListener("click", playRound)
paperBtn.addEventListener("click", playRound)
scissorsBtn.addEventListener("click", playRound)
