const { test } = require('node:test');
const assert = require('node:assert/strict');
const M = require('../assets/js/grover-model.js');
const near = (actual, expected, epsilon = 1e-12) => assert.ok(Math.abs(actual - expected) < epsilon, `${actual} != ${expected}`);
test('Nonogram runs distinguish [2] from separated [1, 1]', () => {
  assert.deepEqual(M.runs([1, 0, 1]), [1, 1]);
  assert.deepEqual(M.runs([1, 1, 0]), [2]);
  assert.deepEqual(M.runs([0, 0, 0]), []);
  assert.deepEqual(M.runs([1, 1, 1]), [3]);
});
test('exhaustive 512-board search: 12 row-valid boards, exactly one solution', () => {
  assert.equal(M.boards.length, 512);
  [512, 192, 48, 12].forEach((count, rows) => assert.equal(M.boards.filter(b => M.check(b).slice(0, rows).every(Boolean)).length, count));
  const solutions = M.boards.filter(b => M.check(b).every(Boolean));
  assert.deepEqual(solutions, [[0, 0, 1, 1, 1, 0, 0, 1, 1]]);
});
test('slide encoding preserves a b c d order and all 16 prepared codes', () => {
  const valid = [], marked = [];
  for (let i = 0; i < 16; i++) {
    const code = i.toString(2).padStart(4, '0'), board = M.decode(code), checks = M.finalChecks(code);
    if (board) { valid.push(board.join('')); assert.ok(M.check(board).slice(0, 3).every(Boolean)); assert.deepEqual(checks, M.check(board).slice(3)); }
    else { assert.ok(code.startsWith('11')); assert.ok(!checks.every(Boolean)); }
    if (checks.every(Boolean)) marked.push(code);
  }
  assert.equal(new Set(valid).size, 12);
  assert.deepEqual(marked, ['0001']);
  assert.deepEqual(M.decode('0001'), M.solution);
  assert.deepEqual(M.finalChecks('1101'), [false, false, true]); // Actual CNOT/X decoder, not an invented invalid-code gate.
});
test('every Oracle branch uncomputes to zero and marks only the solution', () => {
  for (const board of M.boards) {
    const checks = M.check(board), trace = M.oracleTrace(checks);
    assert.equal(trace[7].count, checks.filter(Boolean).length);
    assert.equal(trace[7].marked, board.join('') === M.solution.join(''));
    assert.equal(trace.at(-1).count, 0);
    assert.ok(trace.every(frame => frame.count >= 0 && frame.count <= 6));
  }
});
test('reference Grover probabilities and angles, including overshoot', () => {
  near(M.grover(512, 17).probability, 0.9994480261540108);
  near(M.grover(512, 17).phi * 180 / Math.PI, 88.653762, 1e-6);
  near(M.grover(512, 0).theta * 180 / Math.PI, 2.532965, 1e-6);
  near(M.grover(16, 0).theta * 180 / Math.PI, 14.477512, 1e-6);
  near(M.grover(16, 2).probability, 0.908447265625);
  near(M.grover(16, 2).phi * 180 / Math.PI, 72.387561, 1e-6);
  near(M.grover(16, 3).phi * 180 / Math.PI, 101.342585, 1e-6);
  near(M.grover(16, 3).probability, 0.9613189697265625);
  near(M.grover(16, 4).probability, 0.5817041397094724);
  assert.ok(M.grover(16, 3).x < 0);
  assert.ok(M.grover(16, 7).y < 0);
  for (const [n, max, best] of [[512, 35, 17], [16, 7, 3]]) {
    const states = Array.from({ length: max + 1 }, (_, r) => M.grover(n, r));
    assert.equal(states.findIndex(s => s.probability === Math.max(...states.map(s => s.probability))), best);
    states.forEach(s => near(s.x ** 2 + s.y ** 2, 1));
    near(states[0].probability, 1 / n);
  }
});
test('independent amplitude simulation: Oracle preserves probabilities; Diffusion matches the explorer', () => {
  for (const [n, max] of [[512, 35], [16, 7]]) {
    let amplitudes = Array(n).fill(1 / Math.sqrt(n));
    for (let r = 0; r <= max; r++) {
      near(amplitudes[0] ** 2, M.grover(n, r).probability);
      const before = amplitudes.map(a => a * a);
      amplitudes[0] *= -1;
      assert.deepEqual(amplitudes.map(a => a * a), before);
      const mean = amplitudes.reduce((a, b) => a + b, 0) / n;
      amplitudes = amplitudes.map(a => 2 * mean - a);
    }
  }
});
