let humanScore = 0
let computerScore = 0


const playRound = (humanChoice, getComputerChoice) => {
     humanChoice = humanChoice.toLowerCase()

    
}

const humanSelection = getHumanChoice()
const computerSelection = getComputerChoice()




const getComputerChoice = () =>{
    let choices = ['rock', 'paper', 'scissor']

    return  choices[Math.floor(Math.random()*3)]

}

const getHumanChoice = () => {
    let humanChoice = prompt("select 'Rock', 'paper' or 'scissor'")
    return humanChoice
}





