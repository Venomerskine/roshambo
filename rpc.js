//doucuments
let rockBtn = document.getElementById("rock")
let paperBtn = document.getElementById("paper")
let scissorBtn = document.getElementById("scissor")

let hmnScore = document.getElementById("hmnScore")
let cmpScore = document.getElementById("cmpScore")
let messageDisplay = document.getElementById("message")


//get choices
  const getComputerChoice = () => {
  const choices = ["rock", "paper", "scissors"];
  return choices[Math.floor(Math.random() * 3)];
};


//initials
let humanScore = 0;
let computerScore = 0;



//playround function
const playRound = (humanChoice, computerChoice) => {
  humanChoice = humanChoice.toLowerCase();

  if (computerChoice === humanChoice) {
    messageDisplay.textContent = "It's a tie for this round!";
    return "tie";
  } else if (
    (computerChoice === "rock" && humanChoice === "paper") ||
    (computerChoice === "paper" && humanChoice === "scissors") ||
    (computerChoice === "scissors" && humanChoice === "rock")
  ) {
    messageDisplay.textContent = `You win this round! ${humanChoice} beats ${computerChoice}.`;
    return "human";
  } else {
    messageDisplay.textContent = `You lose this round! ${computerChoice} beats ${humanChoice}.`;
    return "computer";
  }
};


// New function to handle the game logic for each click
const playAndDisplay = (humanSelection) => {
  let computerChoice = getComputerChoice();
  const result = playRound(humanSelection, computerChoice);

  if (result === "human") {
    humanScore++;
  } else if (result === "computer") {
    computerScore++;
  }

  hmnScore.textContent = humanScore;
  cmpScore.textContent = computerScore;

  // Check for a winner 
  if (humanScore >= 5) {
    messageDisplay.textContent = "Congratulations, you win the game!";
    disableButtons(); 
  } else if (computerScore >= 5) {
    messageDisplay.textContent = "The computer wins the game!";
    disableButtons();
  }
};

// New function to disable the buttons once the game is over
const disableButtons = () => {
  rockBtn.disabled = true;
  paperBtn.disabled = true;
  scissorBtn.disabled = true;
};

    
// Event listeners 
rockBtn.addEventListener("click", () => playAndDisplay("rock"));
paperBtn.addEventListener("click", () => playAndDisplay("paper"));
scissorBtn.addEventListener("click", () => playAndDisplay("scissors"));
