import { calculateWinner, createEmptyBoard, isBoardFull } from "./board.js";
export class Game {
    constructor(startingPlayer = "X") {
        this.board = createEmptyBoard();
        this.currentPlayer = startingPlayer;
        this.status = "playing";
        this.winner = null;
        this.winningLine = null;
    }
    getSnapshot() {
        return {
            board: [...this.board],
            currentPlayer: this.currentPlayer,
            status: this.status,
            winner: this.winner,
            winningLine: this.winningLine ? [...this.winningLine] : null,
        };
    }
    playMove(index) {
        if (this.status !== "playing") {
            return this.getSnapshot();
        }
        if (index < 0 || index >= this.board.length) {
            return this.getSnapshot();
        }
        if (this.board[index] !== null) {
            return this.getSnapshot();
        }
        this.board[index] = this.currentPlayer;
        const { winner, line } = calculateWinner(this.board);
        if (winner) {
            this.status = "won";
            this.winner = winner;
            this.winningLine = line;
            return this.getSnapshot();
        }
        if (isBoardFull(this.board)) {
            this.status = "draw";
            return this.getSnapshot();
        }
        this.currentPlayer = this.currentPlayer === "X" ? "O" : "X";
        return this.getSnapshot();
    }
    reset(startingPlayer = "X") {
        this.board = createEmptyBoard();
        this.currentPlayer = startingPlayer;
        this.status = "playing";
        this.winner = null;
        this.winningLine = null;
        return this.getSnapshot();
    }
}
