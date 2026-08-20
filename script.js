const cells = document.querySelectorAll(".cell");

const statusText =
    document.getElementById("status");

const restartButton =
    document.getElementById("restart");

const winningLine =
    document.getElementById("winning-line");


/* =========================
   GAME DATA
========================= */

let board = [
    "", "", "",
    "", "", "",
    "", "", ""
];

let currentPlayer = "X";

let gameActive = true;


/* =========================
   WINNING COMBINATIONS
========================= */

const winningCombinations = [

    [0, 1, 2], // Top

    [3, 4, 5], // Middle

    [6, 7, 8], // Bottom

    [0, 3, 6], // Left

    [1, 4, 7], // Center

    [2, 5, 8], // Right

    [0, 4, 8], // Diagonal

    [2, 4, 6]  // Diagonal
];


/* =========================
   CELL POSITIONS
========================= */

const linePositions = {

    "0-2": {
        x: 0,
        y: 46,
        width: 300,
        angle: 0
    },

    "3-5": {
        x: 0,
        y: 150,
        width: 300,
        angle: 0
    },

    "6-8": {
        x: 0,
        y: 254,
        width: 300,
        angle: 0
    },

    "0-6": {
        x: 46,
        y: 0,
        width: 300,
        angle: 90
    },

    "1-7": {
        x: 150,
        y: 0,
        width: 300,
        angle: 90
    },

    "2-8": {
        x: 254,
        y: 0,
        width: 300,
        angle: 90
    },

    "0-8": {
        x: 0,
        y: 0,
        width: 424,
        angle: 45
    },

    "2-6": {
        x: 300,
        y: 0,
        width: 424,
        angle: 135
    }
};


/* =========================
   CLICK EVENT
========================= */

cells.forEach(cell => {

    cell.addEventListener(
        "click",
        handleCellClick
    );

});


restartButton.addEventListener(
    "click",
    restartGame
);


/* =========================
   PLAYER MOVE
========================= */

function handleCellClick(event) {

    const index =
        Number(event.target.dataset.index);


    /* Already occupied */

    if (
        board[index] !== "" ||
        !gameActive
    ) {

        return;
    }


    /* Put player's symbol */

    board[index] =
        currentPlayer;


    event.target.textContent =
        currentPlayer;


    /* Add player color */

    event.target.classList.add(
        currentPlayer === "X"
            ? "x"
            : "o"
    );


    checkWinner();
}


/* =========================
   CHECK WINNER
========================= */

function checkWinner() {

    for (
        let combination of winningCombinations
    ) {

        const [a, b, c] =
            combination;


        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {

            /* Winner */

            gameActive = false;


            /* Winning cells */

            combination.forEach(index => {

                cells[index].classList.add(

                    currentPlayer === "X"
                        ? "winner-x"
                        : "winner-o"

                );

            });


            /* Draw winning line */

            drawWinningLine(
                combination
            );


            statusText.textContent =
                `🎉 Player ${currentPlayer} Wins!`;


            return;
        }
    }


    /* =========================
       DRAW
    ========================= */

    if (!board.includes("")) {

        gameActive = false;

        statusText.textContent =
            "🤝 It's a Draw!";

        return;
    }


    /* =========================
       CHANGE PLAYER
    ========================= */

    currentPlayer =
        currentPlayer === "X"
            ? "O"
            : "X";


    statusText.textContent =
        `Player ${currentPlayer}'s Turn`;
}


/* =========================
   DRAW WINNING LINE
========================= */

function drawWinningLine(
    combination
) {

    const first =
        combination[0];

    const last =
        combination[2];


    const key =
        `${first}-${last}`;


    const position =
        linePositions[key];


    if (!position) {

        return;
    }


    /* Remove old line */

    winningLine.className = "";


    /* Force animation restart */

    void winningLine.offsetWidth;


    /* Position line */

    winningLine.style.left =
        `${position.x}px`;

    winningLine.style.top =
        `${position.y}px`;

    winningLine.style.width =
        `${position.width}px`;

    winningLine.style.transform =
        `rotate(${position.angle}deg)`;


    /* Add player's line color */

    winningLine.classList.add(

        currentPlayer === "X"
            ? "line-x"
            : "line-o"

    );
}


/* =========================
   RESTART GAME
========================= */

function restartGame() {

    board = [
        "", "", "",
        "", "", "",
        "", "", ""
    ];


    currentPlayer = "X";

    gameActive = true;


    statusText.textContent =
        "Player X's Turn";


    cells.forEach(cell => {

        cell.textContent = "";

        cell.classList.remove(
            "x",
            "o",
            "winner-x",
            "winner-o"
        );

    });


    /* Remove winning line */

    winningLine.className = "";

    winningLine.style.width = "0";

}