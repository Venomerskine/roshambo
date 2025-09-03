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
    console.log('You tie in this round')
    return 'tie';
  } else if (
    (computerChoice === "rock" && humanChoice === "paper") ||
    (computerChoice === "paper" && humanChoice === "scissors") ||
    (computerChoice === "scissors" && humanChoice === "rock")
  ) {
    console.log("You take this round")
    return 'human'
  } else {
    console.log('You loose this round')
    return 'computer'
  }

};

    
// Rock 

rockBtn.addEventListener('click', ()=>{
  
  let computerChoice = getComputerChoice()
  const score = playRound("rock", computerChoice);
  if (score == 'human'){
      humanScore++
    } else if (score == 'computer'){
      computerScore++
  } 
  
hmnScore.textContent = humanScore
cmpScore.textContent = computerScore

})

//Paper

paperBtn.addEventListener('click', ()=>{

  let computerChoice = getComputerChoice()
  const score = playRound("paper", computerChoice);
  if (score == 'human'){
      humanScore++
    } else if (score == 'computer'){
      computerScore++
  } 
  
hmnScore.textContent = humanScore
cmpScore.textContent = computerScore

})


//Scissor

scissorBtn.addEventListener('click', ()=>{


   let computerChoice = getComputerChoice()
  const score = playRound("scissors", computerChoice);
  if (score == 'human'){
      humanScore++
    } else if (score == 'computer'){
      computerScore++
  } 
  
hmnScore.textContent = humanScore
cmpScore.textContent = computerScore 
})


