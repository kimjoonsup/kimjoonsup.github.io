/* Pure model shared by the page and the exhaustive Node tests. */
(function (root) {
  'use strict';
  const clues = [[1], [2], [2], [1], [2], [1, 1]];
  const rowCodes = [{ '10': '100', '01': '010', '00': '001' }, { '0': '110', '1': '011' }, { '0': '110', '1': '011' }];
  function runs(line) {
    const result = [];
    let length = 0;
    for (const cell of [...line, 0]) {
      if (Number(cell)) length++;
      else if (length) { result.push(length); length = 0; }
    }
    return result;
  }
  function check(board) {
    const lines = [board.slice(0, 3), board.slice(3, 6), board.slice(6, 9), ...[0, 1, 2].map(c => [board[c], board[c + 3], board[c + 6]])];
    return lines.map((line, i) => JSON.stringify(runs(line)) === JSON.stringify(clues[i]));
  }
  const boards = Array.from({ length: 512 }, (_, i) => i.toString(2).padStart(9, '0').split('').map(Number));
  const solution = boards.find(board => check(board).every(Boolean));
  // Final slides 4–7, 11, 14, 16, 21: displayed strings are a b c d.
  function decode(code) {
    if (!/^[01]{4}$/.test(code) || code.startsWith('11')) return null;
    return (rowCodes[0][code.slice(0, 2)] + rowCodes[1][code[2]] + rowCodes[2][code[3]]).split('').map(Number);
  }
  // The circuit's column predicates, including unused ab=11 inputs.
  function finalChecks(code) {
    const [a, b, c, d] = code.split('').map(Number);
    // Slide 17 uses CNOT(b, a), then X(a): the decoded control is NOT(a XOR b).
    return [a + (1 - c) + (1 - d) === 1, b === 0, a === b && c === 0 && d === 1];
  }
  function grover(n, iteration) {
    const theta = Math.asin(1 / Math.sqrt(n));
    const phi = (2 * iteration + 1) * theta;
    return { theta, phi, x: Math.cos(phi), y: Math.sin(phi), probability: Math.sin(phi) ** 2 };
  }
  function oracleTrace(checks) {
    let count = 0;
    const trace = [{ count, active: -1, stage: 'ready' }];
    checks.forEach((pass, active) => { if (pass) count++; trace.push({ count, active, stage: 'count', pass }); });
    trace.push({ count, active: -1, stage: 'phase', marked: checks.every(Boolean) });
    for (let i = checks.length - 1; i >= 0; i--) {
      if (checks[i]) count--;
      trace.push({ count, active: i, stage: 'uncount', pass: checks[i] });
    }
    trace.push({ count: 0, active: -1, stage: 'done', marked: checks.every(Boolean) });
    return trace;
  }
  const api = { clues, rowCodes, runs, check, boards, solution, decode, finalChecks, grover, oracleTrace };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.GroverModel = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
