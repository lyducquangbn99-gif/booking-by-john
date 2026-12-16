import test from 'node:test';
import assert from 'node:assert/strict';
import { playMove, outcome, type Cell } from '../lib/classic-game.ts';
test('computer responds legally and blocks immediate wins', () => {
  const r = playMove(['X','X','','','O','','','','O'], 3);
  assert.equal(r.board[2], 'O');
});
test('rejects occupied cells, out-of-range, invalid state and completed games', () => {
  for (const i of [-1,9,1.5,NaN]) assert.throws(() => playMove(Array(9).fill(''), i));
  assert.throws(() => playMove(['X','O','','','','','','',''],0));
  assert.throws(() => playMove(['X','X','X','O','O','','','',''],5));
});
test('all reachable paths terminate without illegal overwrites', () => {
  let terminals = 0;
  function visit(board: Cell[]) {
    if (outcome(board) !== 'playing') { terminals++; return; }
    for (let i=0;i<9;i++) if (!board[i]) {
      const next = playMove(board,i);
      assert.equal(next.board[i], 'X');
      board.forEach((cell,j) => { if(cell) assert.equal(next.board[j],cell); });
      assert.ok(next.board.filter(Boolean).length > board.filter(Boolean).length);
      visit(next.board);
    }
  }
  visit(Array(9).fill('')); assert.ok(terminals > 0);
});
