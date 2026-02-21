import { Game } from "../game/game.js";
export function initGameUI(root) {
    const game = new Game("X");
    const scores = { X: 0, O: 0 };
    const shell = document.createElement("div");
    shell.className = "ttt-shell";
    const header = document.createElement("div");
    header.className = "ttt-header";
    const titleBlock = document.createElement("div");
    titleBlock.className = "ttt-title-block";
    const title = document.createElement("div");
    title.className = "ttt-title";
    title.innerHTML = `<span>Tic‑Tac‑Toe</span>`;
    const subtitle = document.createElement("div");
    subtitle.className = "ttt-subtitle";
    subtitle.textContent = "Play a polished, minimal tic‑tac‑toe experience.";
    titleBlock.appendChild(title);
    titleBlock.appendChild(subtitle);
    const scoreCard = document.createElement("div");
    scoreCard.className = "ttt-score-card";
    const scoreXPill = document.createElement("div");
    scoreXPill.className = "ttt-score-pill ttt-score-pill--x";
    const scoreXLabel = document.createElement("span");
    scoreXLabel.className = "ttt-score-label";
    scoreXLabel.textContent = "X";
    const scoreXValue = document.createElement("span");
    scoreXValue.className = "ttt-score-value";
    scoreXValue.textContent = "0";
    scoreXPill.appendChild(scoreXLabel);
    scoreXPill.appendChild(scoreXValue);
    const scoreOPill = document.createElement("div");
    scoreOPill.className = "ttt-score-pill ttt-score-pill--o";
    const scoreOLabel = document.createElement("span");
    scoreOLabel.className = "ttt-score-label";
    scoreOLabel.textContent = "O";
    const scoreOValue = document.createElement("span");
    scoreOValue.className = "ttt-score-value";
    scoreOValue.textContent = "0";
    scoreOPill.appendChild(scoreOLabel);
    scoreOPill.appendChild(scoreOValue);
    scoreCard.appendChild(scoreXPill);
    scoreCard.appendChild(scoreOPill);
    header.appendChild(titleBlock);
    header.appendChild(scoreCard);
    const statusRow = document.createElement("div");
    statusRow.className = "ttt-status-row";
    const statusChip = document.createElement("div");
    statusChip.className = "ttt-status-chip";
    const statusDot = document.createElement("span");
    statusDot.className = "ttt-status-dot ttt-status-dot--playing";
    const statusTextWrapper = document.createElement("div");
    const statusText = document.createElement("div");
    statusText.className = "ttt-status-text";
    const statusSub = document.createElement("div");
    statusSub.className = "ttt-status-sub";
    statusTextWrapper.appendChild(statusText);
    statusTextWrapper.appendChild(statusSub);
    statusChip.appendChild(statusDot);
    statusChip.appendChild(statusTextWrapper);
    const actionRow = document.createElement("div");
    actionRow.className = "ttt-action-row";
    const resetButton = document.createElement("button");
    resetButton.type = "button";
    resetButton.className = "ttt-button ttt-button-ghost";
    resetButton.textContent = "Reset board";
    const newMatchButton = document.createElement("button");
    newMatchButton.type = "button";
    newMatchButton.className = "ttt-button ttt-button-primary";
    newMatchButton.textContent = "New match";
    actionRow.appendChild(resetButton);
    actionRow.appendChild(newMatchButton);
    statusRow.appendChild(statusChip);
    statusRow.appendChild(actionRow);
    const winnerCallout = document.createElement("div");
    winnerCallout.className = "ttt-winner-callout";
    winnerCallout.setAttribute("aria-live", "polite");
    const boardEl = document.createElement("div");
    boardEl.className = "ttt-board";
    const cellEls = [];
    for (let i = 0; i < 9; i++) {
        const cell = document.createElement("button");
        cell.type = "button";
        cell.className = "ttt-cell ttt-cell--empty";
        cell.dataset.index = String(i);
        cell.textContent = "";
        cell.addEventListener("click", () => {
            const before = game.getSnapshot();
            const after = game.playMove(i);
            handleSnapshotChange(before, after);
            render(after);
        });
        boardEl.appendChild(cell);
        cellEls.push(cell);
    }
    const footer = document.createElement("div");
    footer.className = "ttt-footer";
    const footerLeft = document.createElement("div");
    footerLeft.textContent = "First to 3 wins? Keep score above.";
    const footerRight = document.createElement("div");
    footerRight.textContent = "Made with \u2764\uFE0F";
    footer.appendChild(footerLeft);
    footer.appendChild(footerRight);
    shell.appendChild(header);
    shell.appendChild(statusRow);
    shell.appendChild(winnerCallout);
    shell.appendChild(boardEl);
    shell.appendChild(footer);
    root.innerHTML = "";
    root.appendChild(shell);
    function handleSnapshotChange(before, after) {
        if (before.status === "playing" && after.status === "won" && after.winner) {
            scores[after.winner] += 1;
            scoreXValue.textContent = String(scores.X);
            scoreOValue.textContent = String(scores.O);
        }
    }
    function render(snapshot) {
        snapshot.board.forEach((cell, index) => {
            const cellEl = cellEls[index];
            cellEl.classList.remove("ttt-cell--x", "ttt-cell--o", "ttt-cell--empty", "ttt-cell--winning", "ttt-cell--disabled");
            cellEl.classList.add("ttt-cell");
            if (cell === null) {
                cellEl.textContent = "";
                cellEl.classList.add("ttt-cell--empty");
            }
            else {
                cellEl.textContent = cell;
                cellEl.classList.add(cell === "X" ? "ttt-cell--x" : "ttt-cell--o");
            }
        });
        if (snapshot.winningLine) {
            for (const index of snapshot.winningLine) {
                cellEls[index].classList.add("ttt-cell--winning");
            }
        }
        const isInteractive = snapshot.status === "playing";
        cellEls.forEach((cellEl) => {
            if (!isInteractive) {
                cellEl.classList.add("ttt-cell--disabled");
            }
            else {
                cellEl.classList.remove("ttt-cell--disabled");
            }
        });
        statusDot.classList.remove("ttt-status-dot--playing", "ttt-status-dot--won", "ttt-status-dot--draw");
        if (snapshot.status === "playing") {
            statusDot.classList.add("ttt-status-dot--playing");
            statusText.textContent = `${snapshot.currentPlayer}'s turn`;
            statusSub.textContent = "Tap a square to place your mark.";
            winnerCallout.classList.remove("ttt-winner-callout--visible", "ttt-winner-callout--x", "ttt-winner-callout--o");
        }
        else if (snapshot.status === "won" && snapshot.winner) {
            statusDot.classList.add("ttt-status-dot--won");
            statusText.textContent = `${snapshot.winner} wins!`;
            statusSub.textContent = "Hit “New match” to keep the streak going.";
            winnerCallout.textContent = `${snapshot.winner} wins!`;
            winnerCallout.classList.add("ttt-winner-callout--visible", `ttt-winner-callout--${snapshot.winner.toLowerCase()}`);
            winnerCallout.classList.remove(snapshot.winner === "X" ? "ttt-winner-callout--o" : "ttt-winner-callout--x");
        }
        else {
            statusDot.classList.add("ttt-status-dot--draw");
            statusText.textContent = "It's a draw.";
            statusSub.textContent = "Smart game. Try another round.";
            winnerCallout.classList.remove("ttt-winner-callout--visible", "ttt-winner-callout--x", "ttt-winner-callout--o");
        }
    }
    resetButton.addEventListener("click", () => {
        const snapshot = game.reset(game.getSnapshot().currentPlayer);
        render(snapshot);
    });
    newMatchButton.addEventListener("click", () => {
        const nextStarter = game.getSnapshot().currentPlayer === "X" ? "O" : "X";
        const snapshot = game.reset(nextStarter);
        render(snapshot);
    });
    render(game.getSnapshot());
}
