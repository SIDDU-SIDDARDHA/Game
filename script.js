const board = document.getElementById('board');
const statusText = document.getElementById('status');
const restartBtn = document.getElementById('restart');
let cells = [];
let currentPlayer = 'X';
let gameOver = false;

const winCombinations = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6]             // diagonals
];

function createBoard() {
  board.innerHTML = '';
  cells = [];
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    cell.dataset.index = i;
    cell.addEventListener('click', handleMove);
    board.appendChild(cell);
    cells.push(cell);
  }
  statusText.textContent = "Player X's turn";
  gameOver = false;
  currentPlayer = 'X';
}

function handleMove(e) {
  const cell = e.target;
  const index = cell.dataset.index;

  if (cell.textContent !== '' || gameOver) return;

  cell.textContent = currentPlayer;

  if (checkWinner(currentPlayer)) {
    statusText.textContent = `🎉 Player ${currentPlayer} wins!`;
    gameOver = true;
  } else if (checkTie()) {
    statusText.textContent = "🤝 It's a tie!";
    gameOver = true;
  } else {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    statusText.textContent = `Player ${currentPlayer}'s turn`;
  }
}

function checkWinner(player) {
  for (const combo of winCombinations) {
    if (combo.every(index => cells[index].textContent === player)) {
      combo.forEach(index => cells[index].classList.add('winner'));
      return true;
    }
  }
  return false;
}

function checkTie() {
  return cells.every(cell => cell.textContent !== '');
}

restartBtn.addEventListener('click', createBoard);

createBoard(); // Start game
