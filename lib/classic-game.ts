export type Cell = '' | 'X' | 'O';
export type Outcome = 'playing' | 'win' | 'loss' | 'draw';
const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
export function outcome(board: Cell[]): Outcome {
  if (lines.some(line => line.every(i => board[i] === 'X'))) return 'win';
  if (lines.some(line => line.every(i => board[i] === 'O'))) return 'loss';
  return board.every(Boolean) ? 'draw' : 'playing';
}
/** Server uses the same deterministic opponent. Clients never submit a score. */
export function playMove(previous: Cell[], position: number): { board: Cell[]; outcome: Outcome } {
  if (previous.length !== 9 || previous.some(c => !['','X','O'].includes(c)) || !Number.isInteger(position) || position < 0 || position > 8 || previous[position] || outcome(previous) !== 'playing' || previous.filter(c => c === 'X').length !== previous.filter(c => c === 'O').length) throw new RangeError('Invalid move');
  const board = [...previous]; board[position] = 'X';
  if (outcome(board) === 'playing') {
    const available = [4,0,2,6,8,1,3,5,7].filter(i => !board[i]);
    const find = (mark: Cell) => available.find(i => { const copy = [...board]; copy[i] = mark; return outcome(copy) === (mark === 'O' ? 'loss' : 'win'); });
    board[find('O') ?? find('X') ?? available[0]] = 'O';
  }
  return { board, outcome: outcome(board) };
}
