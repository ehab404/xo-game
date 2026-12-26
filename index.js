var playerTurn, moves, isGameOver, span, restartButton, board;
playerTurn = "x";
moves = 0;
isGameOver = false;
board = ["", "", "", "", "", "", "", "", ""];
span = document.querySelectorAll("#container .box span");
restartButton = '<button onclick="playAgain()"><svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" class="bi bi-arrow-repeat" viewBox="0 0 16 16"><path d="M11.534 7h3.932a.25.25 0 0 1 .192.41l-1.966 2.36a.25.25 0 0 1-.384 0l-1.966-2.36a.25.25 0 0 1 .192-.41zm-11 2h3.932a.25.25 0 0 0 .192-.41L2.692 6.23a.25.25 0 0 0-.384 0L.342 8.59A.25.25 0 0 0 .534 9z"/><path fill-rule="evenodd" d="M8 3c-1.552 0-2.94.707-3.857 1.818a.5.5 0 1 1-.771-.636A6.002 6.002 0 0 1 13.917 7H12.9A5.002 5.002 0 0 0 8 3zM3.1 9a5.002 5.002 0 0 0 8.757 2.182.5.5 0 1 1 .771.636A6.002 6.002 0 0 1 2.083 9H3.1z"/></svg></button>';

function play(y) {
    if (window.isGameOver == true) { return; }
    if (y.dataset.player != "none") { return; }

    var index = Array.prototype.indexOf.call(span, y);
    if (index < 0) { return; }

    board[index] = playerTurn;
    y.dataset.player = playerTurn;
    y.textContent = playerTurn;
    moves++;

    if (playerTurn == "x") {
        playerTurn = "o";
    } else {
        playerTurn = "x";
    }

    /* Win Types */

    checkWinner(1, 2, 3);
    checkWinner(4, 5, 6);
    checkWinner(7, 8, 9);
    checkWinner(1, 4, 7);
    checkWinner(2, 5, 8);
    checkWinner(3, 6, 9);
    checkWinner(1, 5, 9);
    checkWinner(3, 5, 7);

    /* No Winner */

    if (moves == 9 && window.isGameOver == false) { draw(); }
}

function checkWinner(a, b, c) {
    a--;
    b--;
    c--;
    var mark = board[a];
    if (window.isGameOver == true) { return; }
    if (mark !== "x" && mark !== "o") { return; }
    if (mark === board[b] && mark === board[c]) {
        highlight(a, b, c);
        gameOver(a);
    }
}

function highlight(a, b, c) {
    [a, b, c].forEach(function (i) {
        span[i].parentNode.classList.add("activebox");
    });
}

function playAgain() {
    var alert = document.getElementsByClassName("alert")[0];
    if (alert) { alert.parentNode.removeChild(alert); }
    resetGame();
    window.isGameOver = false;
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    for (var i = 0; i < span.length; i++) {
        span[i].dataset.player = "none";
        span[i].textContent = "\u00A0";
        span[i].parentNode.classList.remove("activebox");
    }
    playerTurn = "x";
    moves = 0;
}

function gameOver(a) {
    var winner = board[a].toUpperCase();
    var gameOverAlertElement = "<b>GAME OVER </b><br><br> Player " + winner + ' Win !!! <br><br>' + restartButton;
    var div = document.createElement("div");
    div.className = "alert";
    div.innerHTML = gameOverAlertElement;
    document.getElementsByTagName("body")[0].appendChild(div);
    window.isGameOver = true;
}

function draw() {
    var drawAlertElement = '<b>DRAW!!!</b><br><br>' + restartButton;
    var div = document.createElement("div");
    div.className = "alert";
    div.innerHTML = drawAlertElement;
    document.getElementsByTagName("body")[0].appendChild(div);
    window.isGameOver = true;
}
