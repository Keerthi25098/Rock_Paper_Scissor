console.log("JS Loaded");

// Select user choices
const userChoices = document.querySelectorAll(".user-choice");

// Elements
const resultText = document.getElementById("resultText");
const playerScoreEl = document.getElementById("playerScore");
const computerScoreEl = document.getElementById("computerScore");
const computerImg = document.getElementById("computerImg");
const buttonContainer = document.getElementById("buttonContainer");
const tryAgainBtn = document.getElementById("tryAgainBtn");

// Scores & rounds
let playerScore = 0;
let computerScore = 0;
let roundCount = 0;

// Options
const options = ["rock", "paper", "scissor"];

// Click events
userChoices.forEach(choice => {
  choice.addEventListener("click", () => {

    // Stop game after 3 rounds
    if (roundCount === 3) return;

    const userChoice = choice.dataset.choice;
    const computerChoice =
      options[Math.floor(Math.random() * options.length)];

    computerImg.src = `assets/${computerChoice}.png`;

    playGame(userChoice, computerChoice);
  });
});

// Game logic
function playGame(user, computer) {

  // Increase round count
  roundCount++;

  // Draw
  if (user === computer) {
    resultText.textContent = `Round ${roundCount}: DRAW 😐`;
  }

  // User wins round
  else if (
    (user === "rock" && computer === "scissor") ||
    (user === "paper" && computer === "rock") ||
    (user === "scissor" && computer === "paper")
  ) {
    playerScore++;
    playerScoreEl.textContent = playerScore;
    resultText.textContent = `Round ${roundCount}: YOU WIN 🎉`;
  }

  // Computer wins round
  else {
    computerScore++;
    computerScoreEl.textContent = computerScore;
    resultText.textContent = `Round ${roundCount}: COMPUTER WINS 🤖`;
  }

  // After 3 rounds → final winner
  if (roundCount === 3) {
    setTimeout(showFinalWinner, 500);
  }
}

// Final result
function showFinalWinner() {
  if (playerScore > computerScore) {
    resultText.textContent = "🏆 YOU ARE THE FINAL WINNER!";
  } else if (computerScore > playerScore) {
    resultText.textContent = "🤖 COMPUTER IS THE FINAL WINNER!";
  } else {
    resultText.textContent = "🤝 MATCH DRAW!";
  }

  // Show Try Again button
  buttonContainer.style.display = "block";
}

// Try Again button click
tryAgainBtn.addEventListener("click", () => {
  playerScore = 0;
  computerScore = 0;
  roundCount = 0;

  playerScoreEl.textContent = playerScore;
  computerScoreEl.textContent = computerScore;
  resultText.textContent = "Make your move!";

  // Reset computer image
  computerImg.src = "assets/rock.png";

  // Hide Try Again button
  buttonContainer.style.display = "none";
});
