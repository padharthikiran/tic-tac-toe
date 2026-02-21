import type { BoardState, CellValue, Player } from "./types.js";

const WINNING_LINES: number[][] = [
  // rows
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  // columns
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  // diagonals
  [0, 4, 8],
  [2, 4, 6],
];

export function createEmptyBoard(): BoardState {
  return Array<CellValue>(9).fill(null);
}

export function isBoardFull(board: BoardState): boolean {
  return board.every((cell) => cell !== null);
}

export function calculateWinner(
  board: BoardState,
): { winner: Player | null; line: number[] | null } {
  for (const [a, b, c] of WINNING_LINES) {
    const cell = board[a];
    if (cell && cell === board[b] && cell === board[c]) {
      return { winner: cell, line: [a, b, c] };
    }
  }

  return { winner: null, line: null };
}

