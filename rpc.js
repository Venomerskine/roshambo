const prompt = require("prompt-sync")();




const getComputerChoice = () => {
  const choices = ["rock", "paper", "scissors"];
  return choices[Math.floor(Math.random() * 3)];
};

const getHumanChoice = () => {
  return prompt("Select 'rock', 'paper', or 'scissors'");
};


const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);

const playGame = () => {

    let humanScore = 0;
    let computerScore = 0;

const playRound = (humanChoice, computerChoice) => {
  humanChoice = humanChoice.toLowerCase();

  if (computerChoice === humanChoice) {
    console.log(`It's a tie! You both chose ${computerChoice}`);
  } else if (
    (computerChoice === "rock" && humanChoice === "paper") ||
    (computerChoice === "paper" && humanChoice === "scissors") ||
    (computerChoice === "scissors" && humanChoice === "rock")
  ) {
    humanScore++;
    
    console.log(`You win! ${humanChoice} beats ${computerChoice}`);
  } else {
    computerScore++;
    console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
  }

  console.log(`Scores => You: ${humanScore}, Computer: ${computerScore}`);
};


}
            