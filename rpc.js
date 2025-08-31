let humanScore = 0
let computerScore = 0


const playRound = (humanChoice, computerChoice) => {
     humanChoice = humanChoice.toLowerCase()

     if(computerChoice == humanChoice ){

     humanScore++
     computerScore++

        console.log(`It's a tie! You both chose ${computerSelection}`)

     } else if (computerChoice == 'rock'&& humanChoice == 'paper'){

        humanScore++
        console.log(`You win! ${humanChoice} beats ${computerChoice}`)


     } else if (computerChoice == 'rock' && humanChoice == 'scissor'){
        computerScore++
        console.log(`You loose! ${computerChoice} beats ${humanChoice}`)

     } else if (computerChoice == 'paper' && humanChoice == 'rock'){
        computerScore++
        console.log(`You loose! ${computerChoice} beats ${humanChoice}`)

     } else if (computerChoice == 'paper' && humanChoice == 'scissor'){
         humanScore++
        console.log(`You win! ${humanChoice} beats ${computerChoice}`)

     } else if (computerChoice == 'scissor' && humanChoice == 'paper'){
        computerScore++
        console.log(`You loose! ${computerChoice} beats ${humanChoice}`)

     } else if (computerChoice == 'scissor' && humanChoice == 'rock'){
        humanScore++
        console.log(`You win! ${humanChoice} beats ${computerChoice}`)
     } 
    
}





const getComputerChoice = () =>{
    let choices = ['rock', 'paper', 'scissor']

    return  choices[Math.floor(Math.random()*3)]

}

const getHumanChoice = () => {
    let humanChoice = prompt("select 'Rock', 'paper' or 'scissor'")
    return humanChoice
}

const humanSelection = getHumanChoice()
const computerSelection = getComputerChoice()


playRound(humanSelection, computerSelection)




