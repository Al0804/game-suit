let playerScore = 0;
let computerScore = 0;
let currentRound = 1;
const maxRounds = 10;
const winsNeeded = 5;
let isPlaying = false;

const choices = ["batu", "gunting", "kertas"];
const emojis = {
  batu: "🪨",
  gunting: "✂️",
  kertas: "📄",
};

function startGame() {
  document.getElementById("introScreen").classList.remove("active");
  document.getElementById("countdownScreen").classList.add("active");

  let count = 3;
  const countdownEl = document.getElementById("countdown");

  const countdownInterval = setInterval(() => {
    count--;
    if (count > 0) {
      countdownEl.textContent = count;
    } else if (count === 0) {
      countdownEl.textContent = "Mulai!";
    } else {
      clearInterval(countdownInterval);
      document.getElementById("countdownScreen").classList.remove("active");
      document.getElementById("gameScreen").classList.add("active");
    }
  }, 800);
}

function play(playerChoice) {
  if (isPlaying) return;
  isPlaying = true;

  const buttons = document.querySelectorAll(".choice-btn");
  buttons.forEach((btn) => (btn.disabled = true));

  const playerDisplay = document.getElementById("playerChoice");
  const computerDisplay = document.getElementById("computerChoice");
  const resultText = document.getElementById("resultText");

  // Reset displays
  playerDisplay.classList.remove("winner", "loser");
  computerDisplay.classList.remove("winner", "loser");
  resultText.className = "result-text";

  // Animation
  playerDisplay.classList.add("animating");
  computerDisplay.classList.add("animating");
  playerDisplay.textContent = "?";
  computerDisplay.textContent = "?";
  resultText.textContent = "Memilih...";

  // Easy mode: Computer has 70% chance to lose
  let computerChoice;
  const random = Math.random();

  if (random < 0.7) {
    // Make computer lose
    if (playerChoice === "batu") {
      computerChoice = "gunting";
    } else if (playerChoice === "gunting") {
      computerChoice = "kertas";
    } else {
      computerChoice = "batu";
    }
  } else if (random < 0.85) {
    // Draw
    computerChoice = playerChoice;
  } else {
    // Computer wins
    if (playerChoice === "batu") {
      computerChoice = "kertas";
    } else if (playerChoice === "gunting") {
      computerChoice = "batu";
    } else {
      computerChoice = "gunting";
    }
  }

  setTimeout(() => {
    playerDisplay.classList.remove("animating");
    computerDisplay.classList.remove("animating");

    playerDisplay.textContent = emojis[playerChoice];
    computerDisplay.textContent = emojis[computerChoice];

    playerDisplay.classList.add("bounce");
    computerDisplay.classList.add("bounce");

    setTimeout(() => {
      playerDisplay.classList.remove("bounce");
      computerDisplay.classList.remove("bounce");
    }, 500);

    const result = getResult(playerChoice, computerChoice);

    if (result === "win") {
      playerScore++;
      resultText.textContent = "Kamu Menang!";
      resultText.className = "result-text win";
      playerDisplay.classList.add("winner");
      computerDisplay.classList.add("loser");
    } else if (result === "lose") {
      computerScore++;
      resultText.textContent = "Kamu Kalah!";
      resultText.className = "result-text lose";
      playerDisplay.classList.add("loser");
      computerDisplay.classList.add("winner");
    } else {
      resultText.textContent = "Seri!";
      resultText.className = "result-text draw";
    }

    updateScore();
    currentRound++;

    setTimeout(() => {
      checkGameEnd();
      isPlaying = false;
      buttons.forEach((btn) => (btn.disabled = false));
    }, 1000);
  }, 1200);
}

function getResult(player, computer) {
  if (player === computer) return "draw";
  if (
    (player === "batu" && computer === "gunting") ||
    (player === "gunting" && computer === "kertas") ||
    (player === "kertas" && computer === "batu")
  ) {
    return "win";
  }
  return "lose";
}

function updateScore() {
  document.getElementById("playerScore").textContent = playerScore;
  document.getElementById("computerScore").textContent = computerScore;
  document.getElementById(
    "roundNumber"
  ).textContent = `${currentRound}/${maxRounds}`;

  const remaining = winsNeeded - playerScore;
  if (remaining > 0) {
    document.getElementById(
      "winsNeeded"
    ).textContent = `${remaining} kemenangan lagi`;
  } else {
    document.getElementById("winsNeeded").textContent = "Target tercapai!";
  }

  const progress = (playerScore / winsNeeded) * 100;
  document.getElementById("progressFill").style.width = `${Math.min(
    progress,
    100
  )}%`;
}

function checkGameEnd() {
  if (playerScore >= winsNeeded) {
    // Player wins
    document.getElementById("gameScreen").classList.remove("active");
    document.getElementById("winScreen").classList.add("active");
  } else if (currentRound > maxRounds) {
    // Game over - player didn't reach 5 wins
    document.getElementById("gameScreen").classList.remove("active");
    document.getElementById("loseScreen").classList.add("active");
  }
}

function openLetter() {
  document.getElementById("envelope").style.display = "none";
  document.getElementById("openLetterBtn").style.display = "none";
  document.getElementById("letterContent").classList.add("show");
}

function restartGame() {
  playerScore = 0;
  computerScore = 0;
  currentRound = 1;
  isPlaying = false;

  document.getElementById("playerScore").textContent = "0";
  document.getElementById("computerScore").textContent = "0";
  document.getElementById("roundNumber").textContent = "1/10";
  document.getElementById("playerChoice").textContent = "?";
  document.getElementById("computerChoice").textContent = "?";
  document.getElementById("resultText").textContent = "Pilih langkahmu";
  document.getElementById("resultText").className = "result-text";
  document.getElementById("winsNeeded").textContent = "5 kemenangan lagi";
  document.getElementById("progressFill").style.width = "0%";

  document.getElementById("playerChoice").classList.remove("winner", "loser");
  document.getElementById("computerChoice").classList.remove("winner", "loser");

  document.getElementById("loseScreen").classList.remove("active");
  document.getElementById("countdownScreen").classList.add("active");

  let count = 3;
  const countdownEl = document.getElementById("countdown");
  countdownEl.textContent = "3";

  const countdownInterval = setInterval(() => {
    count--;
    if (count > 0) {
      countdownEl.textContent = count;
    } else if (count === 0) {
      countdownEl.textContent = "Mulai!";
    } else {
      clearInterval(countdownInterval);
      document.getElementById("countdownScreen").classList.remove("active");
      document.getElementById("gameScreen").classList.add("active");
    }
  }, 800);
}
