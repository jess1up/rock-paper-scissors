// Define game choices: ['rock', 'paper', 'scissors']
// Create function to get computer's random choice
// Create function to get player's choice
// Create function to play single round
// Compare choices and determine winner
// Display results
// Handle invalid inputs


const choices = [`Rock`, `Paper`, `Scissors`];

let humanScore = 0;
let computerScore = 0;

const resultsDiv = document.getElementById('results');

const playerScoreSpan = document.getElementById('player-score');
const computerScoreSpan = document.getElementById('computer-score');

function getComputerChoice() {
    const randomIndex = Math.floor(Math.random () * 3);
    return choices[randomIndex];
}

function getPlayerChoice() {
    let playerSelection = prompt(`Choose Rock, Paper, or Scissors:`).toLowerCase();
    return playerSelection;
}

function playRound(playerSelection, computerSelection) {
    const playerLower = playerSelection.toLowerCase();
    const computerLower = computerSelection.toLowerCase();
    
    if (playerLower === computerLower) {
        return `It's a tie!`;
    } else if (
        (playerLower === 'rock' && computerLower === 'scissors') ||
        (playerLower === 'paper' && computerLower === 'rock') ||
        (playerLower === 'scissors' && computerLower === 'paper')
    ) {
        humanScore++;
        return `You win! ${capitalizeFirst(playerSelection)} beats ${capitalizeFirst(computerSelection)}`;
    } else {
        computerScore++;
        return `You lose! ${capitalizeFirst(computerSelection)} beats ${capitalizeFirst(playerSelection)}`;
    }
}

function checkGameEnd() {
    if (humanScore === 5 || computerScore === 5) {
        humanScore = 0;
        computerScore = 0;
        playerScoreSpan.textContent = '0';
        computerScoreSpan.textContent = '0';
        return "Game Over! " + (humanScore === 5 ? "You Win!" : "Computer Wins!");
    }
    return null;
}

const rockBtn = document.getElementById('rock');

rockBtn.addEventListener('click', function(){
    const result = playRound('rock', getComputerChoice());
    playerScoreSpan.textContent = humanScore;
    computerScoreSpan.textContent = computerScore;
    
    const gameEndMessage = checkGameEnd();
    resultsDiv.textContent = gameEndMessage || result;
});

const paperBtn = document.getElementById('paper');

paperBtn.addEventListener('click', function(){
    const result = playRound('paper', getComputerChoice());
    playerScoreSpan.textContent = humanScore;
    computerScoreSpan.textContent = computerScore;
    
    const gameEndMessage = checkGameEnd();
    resultsDiv.textContent = gameEndMessage || result;
});

const scissorsBtn = document.getElementById('scissors');

scissorsBtn.addEventListener('click', function(){
    const result = playRound('scissors', getComputerChoice());
    playerScoreSpan.textContent = humanScore;
    computerScoreSpan.textContent = computerScore;
    
    const gameEndMessage = checkGameEnd();
    resultsDiv.textContent = gameEndMessage || result;
});

function capitalizeFirst(string) {
    return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
}