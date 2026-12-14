// Tic Tac Toe - CIT 313 jQuery Homework 1
// All game behavior must be written with jQuery: $(...), .on(), .html(), .text(), .addClass(), etc.

$(function () {
  // Game state
  let board = ["", "", "", "", "", "", "", "", ""];  // "X", "O" or "" for each square 0-8
  let turn = "X";
  let gameOver = false;
  let scores = { X: 0, O: 0, cat: 0 };

  // The 8 ways to win: 3 rows, 3 columns, 2 diagonals (square numbers).
  const LINES = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    // TODO: add the 3 columns and the 2 diagonals
  ];

  // TODO 1: show whose turn it is in #status.

  // TODO 2: when a .square is clicked:
  //   - ignore the click if the game is over or the square is already taken
  //   - put an <img> of img/x.svg or img/o.svg in the square, and record the move in board
  //   - check for a winner, then for a cat game (board full, no winner)
  //   - otherwise switch turns and update #status

  // TODO 3: function winner(): return "X" or "O" if a line in LINES is all one letter, otherwise null.

  // TODO 4: end of game: show the result in #message as a Bootstrap alert (no alert()),
  //         add 1 to the right score, update the scoreboard, and highlight the winning squares.

  // TODO 5: #new-game clears the board and message but keeps the scores. X goes first.
  //         #reset-scores sets all scores back to 0.
});
