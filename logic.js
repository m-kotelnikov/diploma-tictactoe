let players = ["x", "o"];
let activePlayer = 0;

let board = [];

function startGame() {
  board = [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
  ];
  activePlayer = Math.floor(Math.random() * players.length);
  renderBoard(board);
  console.log(`Начинает игрок №${activePlayer} (${players[activePlayer]})`);
}

function click (row, col) {
  board[row][col] = players[activePlayer];
  renderBoard(board);
   if (checkWin()) {
    showWinner(activePlayer);
    return
  }
   activePlayer = (activePlayer + 1) % players.length;
}

function checkWin() {
   const player = players[activePlayer];

   for (let i = 0; i < board.length; i++) {
    if (board[i][0] === player && board[i][1] === player && board[i][2] === player) {
      return true;
    }
    if (board[0][i] === player && board[1][i] === player && board[2][i] === player) {
      return true;
    }
   }

   if (board[0][0] === player && board[1][1] === player && board[2][2] === player) {
    return true;
   }
   if (board[0][2] === player && board[1][1] === player && board[2][0] === player) {
    return true;
   }
   
  return false;
}