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
        return 'tie';
      } else if (
        (computerChoice === "rock" && humanChoice === "paper") ||
        (computerChoice === "paper" && humanChoice === "scissors") ||
        (computerChoice === "scissors" && humanChoice === "rock")
      ) {
        return 'human'
      } else {
        return 'computer'
      }

    };

    

    for (let i = 0; i <= 5; i++){
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

const score = playRound(humanSelection, computerSelection);

if (score == 'human'){
 humanScore++
} else {
  computerScore++
}


    }

   return  computerScore > humanScore ? "Computer wins " : "You win"
}
