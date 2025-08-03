const board = document.getElementById("board");
const statusText = document.getElementById("status");
const resultScreen = document.getElementById("resultScreen");
const resultMessage = document.getElementById("resultMessage");

let currentPlayer = "X";
let gameActive = true;
let gameState = ["", "", "", "", "", "", "", "", ""];

const winningCombinations = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

function createBoard() {
  board.innerHTML = "";
  gameState = ["", "", "", "", "", "", "", "", ""];
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.addEventListener("click", () => handleMove(i));
    board.appendChild(cell);
  }
}

function handleMove(index) {
  if (!gameActive || gameState[index] !== "") return;

  gameState[index] = currentPlayer;
  board.children[index].innerHTML = `<span>${currentPlayer}</span>`;

  if (checkWinner()) {
    showResult(`🎉 Player ${currentPlayer} Wins!`);
    return;
  }

  if (!gameState.includes("")) {
    showResult("It's a Draw! 🤝");
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.innerText = `Player ${currentPlayer}'s turn`;
}

function checkWinner() {
  return winningCombinations.some(combo => {
    const [a, b, c] = combo;
    return gameState[a] && gameState[a] === gameState[b] && gameState[a] === gameState[c];
  });
}

function showResult(message) {
  resultMessage.innerText = message;
  resultScreen.classList.add("active");
  gameActive = false;
}

function resetGame() {
  resultScreen.classList.remove("active");
  currentPlayer = "X";
  gameActive = true;
  statusText.innerText = "Player X's turn";
  createBoard();
}

createBoard();