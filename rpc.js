const prompt = require("prompt-sync")();


const playGame = () => {
  const getComputerChoice = () => {
  const choices = ["rock", "paper", "scissors"];
  return choices[Math.floor(Math.random() * 3)];
};

const getHumanChoice = () => {
  return prompt("Select 'rock', 'paper', or 'scissors'");
};





    let humanScore = 0;
    let computerScore = 0;

    const playRound = (humanChoice, computerChoice) => {

      humanChoice = humanChoice.toLowerCase();

      if (computerChoice === humanChoice) {
        console.log('You tie in this round')
        return 'tie';
      } else if (
        (computerChoice === "rock" && humanChoice === "paper") ||
        (computerChoice === "paper" && humanChoice === "scissors") ||
        (computerChoice === "scissors" && humanChoice === "rock")
      ) {
        "You take this round"
        return 'human'
      } else {
        console.log('You loose this round')
        return 'computer'
      }

    };

    

    for (let i = 0; i <= 5; i++){
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

const score = playRound(humanSelection, computerSelection);

if (score == 'human'){
 humanScore++
} else if (score == 'computer'){
  computerScore++
} 


    }


   if(computerScore > humanScore){
    return "Computer wins "
   } else if (computerScore < humanScore){
    return "You win"
   } else {
    return "It's a tie"
   }
}

playGame()
