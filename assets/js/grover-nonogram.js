(function () {
  'use strict';
  const M = window.GroverModel;
  if (!M || !document.querySelector('.grover-page')) return;
  const $ = id => document.getElementById(id);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let board = Array(9).fill(0);
  let oracleTimer = null;
  let oracleIndex = 0;
  let trace = [];
  const labels = ['Row 1 [1]', 'Row 2 [2]', 'Row 3 [2]', 'Column 1 [1]', 'Column 2 [2]', 'Column 3 [1, 1]'];
  function miniBoard(element, value, active = -1) {
    element.classList.toggle('invalid', !value);
    if (!value) { element.textContent = 'Unused code: no row-valid board'; element.setAttribute('aria-label', 'Unused code: no row-valid board'); return; }
    element.innerHTML = value.map((cell, i) => `<span class="gn-mini-cell${cell ? ' filled' : ''}${active >= 0 && (active < 3 ? Math.floor(i / 3) === active : i % 3 === active - 3) ? ' active' : ''}">${cell}</span>`).join('');
    element.setAttribute('aria-label', `Board rows: ${[0, 3, 6].map(i => value.slice(i, i + 3).join('')).join(', ')}`);
  }
  function makeMap(element) { element.innerHTML = M.boards.map(() => '<span></span>').join(''); }
  makeMap($('candidate-map'));
  makeMap($('filter-map'));
  $('puzzle-board').innerHTML = '<span aria-hidden="true"></span>' + [3, 4, 5].map(i => `<div class="gn-clue" data-clue="${i}"></div>`).join('') + [0, 1, 2].map(r => `<div class="gn-clue" data-clue="${r}"></div>` + [0, 1, 2].map(c => `<button type="button" class="gn-cell" data-cell="${r * 3 + c}"><span class="gn-cell-label">q${r * 3 + c}</span></button>`).join('')).join('');
  $('board-bits').innerHTML = board.map((_, i) => `<button type="button" class="gn-bit" data-bit="${i}"></button>`).join('');
  function stopOracle() { clearInterval(oracleTimer); oracleTimer = null; }
  function renderOracle() {
    const frame = trace[oracleIndex];
    miniBoard($('oracle-board'), board, frame.active);
    $('oracle-counter').textContent = `${frame.count.toString(2).padStart(3, '0')} · ${frame.count} / 6`;
    const checks = M.check(board);
    $('oracle-checks').innerHTML = labels.map((label, i) => {
      const seen = oracleIndex > i;
      return `<li class="${frame.active === i ? 'active' : ''}">${label} · ${seen ? checks[i] ? '✓ Met' : '○ Not met' : 'Waiting'}</li>`;
    }).join('');
    let message = 'Ready to check your board.';
    if (frame.stage === 'count') message = `${labels[frame.active]}: ${frame.pass ? 'match; increment the counter' : 'no match; leave the counter unchanged'}.`;
    if (frame.stage === 'phase') message = frame.marked ? 'All six clues match: flip the solution amplitude’s sign. Measurement probability is unchanged.' : 'Fewer than six clues match: no phase mark. Measurement probability is unchanged.';
    if (frame.stage === 'uncount') message = `Uncompute ${labels[frame.active]}: ${frame.pass ? 'undo its increment' : 'no increment to undo'}. The phase mark, if present, remains.`;
    if (frame.stage === 'done') message = `Uncomputation complete: counter 000. ${frame.marked ? 'The solution keeps its phase mark.' : 'This board is unmarked.'} Only the following Diffusion changes probabilities.`;
    $('oracle-status').textContent = message;
    $('oracle-next').disabled = oracleIndex === trace.length - 1;
  }
  function resetOracle() { stopOracle(); oracleIndex = 0; trace = M.oracleTrace(M.check(board)); renderOracle(); }
  function updateBoard(message = '') {
    const checks = M.check(board);
    document.querySelectorAll('[data-cell]').forEach(button => {
      const i = Number(button.dataset.cell);
      button.classList.toggle('filled', !!board[i]);
      button.setAttribute('aria-pressed', String(!!board[i]));
      button.setAttribute('aria-label', `Row ${Math.floor(i / 3) + 1}, column ${i % 3 + 1}, q${i}: ${board[i] ? 'filled' : 'empty'}`);
    });
    document.querySelectorAll('[data-clue]').forEach(el => {
      const i = Number(el.dataset.clue);
      el.classList.toggle('met', checks[i]);
      el.innerHTML = `[${M.clues[i].join(', ')}]<small>${checks[i] ? '✓ Met' : '○ Pending'}</small>`;
    });
    document.querySelectorAll('[data-bit]').forEach(button => {
      const i = Number(button.dataset.bit);
      button.innerHTML = `${board[i]}<small>q${i}</small>`;
      button.setAttribute('aria-label', `q${i}, row ${Math.floor(i / 3) + 1}, column ${i % 3 + 1}: ${board[i]}. Toggle cell`);
      button.setAttribute('aria-pressed', String(!!board[i]));
    });
    const candidate = parseInt(board.join(''), 2);
    $('candidate-range').value = candidate;
    $('candidate-number').textContent = `${candidate} / 511`;
    [...$('candidate-map').children].forEach((el, i) => el.classList.toggle('selected', i === candidate));
    $('candidate-map').setAttribute('aria-label', `512 possible boards; candidate ${candidate}, bits ${board.join('')}, selected`);
    $('puzzle-status').textContent = checks.every(Boolean) ? '✓ Puzzle complete! All six clues are satisfied.' : message || `${checks.filter(Boolean).length} of 6 clues currently met. Keep exploring.`;
    resetOracle();
  }
  function toggle(i) { board[i] = 1 - board[i]; updateBoard(); }
  document.querySelectorAll('[data-cell]').forEach(el => el.addEventListener('click', () => toggle(Number(el.dataset.cell))));
  document.querySelectorAll('[data-bit]').forEach(el => {
    const i = Number(el.dataset.bit);
    el.addEventListener('click', () => toggle(i));
    const highlight = on => document.querySelector(`[data-cell="${i}"]`).classList.toggle('linked', on);
    el.addEventListener('mouseenter', () => highlight(true)); el.addEventListener('mouseleave', () => highlight(false));
    el.addEventListener('focus', () => highlight(true)); el.addEventListener('blur', () => highlight(false));
  });
  $('puzzle-reset').addEventListener('click', () => { board.fill(0); updateBoard(); });
  $('puzzle-solution').addEventListener('click', () => { board = [...M.solution]; updateBoard(); });
  $('puzzle-hint').addEventListener('click', () => {
    const i = board.findIndex((cell, index) => cell !== M.solution[index]);
    if (i >= 0) { board[i] = M.solution[i]; updateBoard(`Hint: row ${Math.floor(i / 3) + 1}, column ${i % 3 + 1} should be ${board[i] ? 'filled' : 'empty'}.`); }
  });
  $('candidate-range').addEventListener('input', e => { board = [...M.boards[Number(e.target.value)]]; updateBoard(); });
  function nextOracle() { if (oracleIndex < trace.length - 1) oracleIndex++; renderOracle(); if (oracleIndex === trace.length - 1) stopOracle(); }
  $('oracle-run').addEventListener('click', () => { resetOracle(); nextOracle(); if (!reduced.matches) oracleTimer = setInterval(nextOracle, 850); });
  $('oracle-next').addEventListener('click', () => { stopOracle(); nextOracle(); });
  $('oracle-reset').addEventListener('click', resetOracle);
  updateBoard();

  let filter = 0;
  function renderFilter() {
    let remaining = 0;
    [...$('filter-map').children].forEach((el, i) => { const keep = M.check(M.boards[i]).slice(0, filter).every(Boolean); el.classList.toggle('excluded', !keep); if (keep) remaining++; });
    const previous = [512, 512, 192, 48][filter];
    $('filter-status').textContent = filter ? `${remaining} boards remain · rows 1${filter > 1 ? `–${filter}` : ''} satisfied · ${previous - remaining} removed by this row${filter === 3 ? ' · 3 × 2 × 2 = 12' : ''}` : '512 boards · no row constraints applied';
    $('filter-map').setAttribute('aria-label', `${remaining} solid squares remain out of 512 boards after ${filter} row constraints; outlined squares are excluded`);
    $('filter-next').textContent = filter === 3 ? 'All row constraints applied' : `Apply row ${filter + 1} constraint`;
    $('filter-next').disabled = filter === 3;
  }
  $('filter-next').addEventListener('click', () => { filter = Math.min(3, filter + 1); renderFilter(); });
  $('filter-reset').addEventListener('click', () => { filter = 0; renderFilter(); });
  renderFilter();

  let code = '1000';
  let compareFinal = true;
  $('row-patterns').innerHTML = M.rowCodes.map((mapping, i) => `<fieldset><legend>Row ${i + 1} · ${i === 0 ? '2 qubits (a b)' : `1 qubit (${i === 1 ? 'c' : 'd'})`}</legend><div class="gn-pattern-buttons">${Object.entries(mapping).sort(([a], [b]) => b.localeCompare(a)).map(([bits, pattern]) => `<button type="button" data-row="${i}" data-code="${bits}" aria-label="Row ${i + 1}: pattern ${pattern}, code ${bits}">${pattern} · ${bits}</button>`).join('')}</div></fieldset>`).join('');
  $('encoding-codes').innerHTML = Array.from({ length: 16 }, (_, i) => { const bits = i.toString(2).padStart(4, '0'); return `<button type="button" data-encoded="${bits}" class="${i >= 12 ? 'unused' : ''}" aria-label="Code ${bits}, ${i >= 12 ? 'unused' : 'row-valid'}">${bits}<small>${i >= 12 ? 'Unused' : 'Row-valid'}</small></button>`; }).join('');
  function renderComparison() {
    const decoded = M.decode(code);
    const checks = decoded ? M.check(decoded) : null;
    const columns = M.finalChecks(code);
    $('compare-mid').setAttribute('aria-pressed', String(!compareFinal));
    $('compare-final').setAttribute('aria-pressed', String(compareFinal));
    $('compare-checks').innerHTML = labels.map((label, i) => `<div class="${compareFinal && i < 3 ? 'skipped' : ''}"><strong>${label}</strong><br>${compareFinal ? i < 3 ? decoded ? 'Encoded · no check' : 'Unused row code' : columns[i - 3] ? '✓ Match · +1' : '○ No match' : checks ? checks[i] ? '✓ Match · +1' : '○ No match' : 'No decoded board'}</div>`).join('');
    const count = compareFinal ? columns.filter(Boolean).length : checks ? checks.filter(Boolean).length : 0;
    $('compare-status').textContent = !decoded && !compareFinal ? 'This unused final code has no row-valid board to compare with the cell-based midterm encoding.' : `${compareFinal ? '2' : '3'} counter qubits · count ${count} / ${compareFinal ? 3 : 6} (${count.toString(2).padStart(compareFinal ? 2 : 3, '0')}). ${count === (compareFinal ? 3 : 6) ? 'Solution: phase mark, then uncompute to zero.' : 'No solution phase mark; uncompute to zero.'}${!decoded ? ' Unused codes cannot pass all three column checks.' : ''}`;
  }
  function renderEncoding() {
    const decoded = M.decode(code);
    miniBoard($('encoded-board'), decoded);
    $('encoded-code').textContent = code;
    $('encoded-status').textContent = decoded ? `Row-valid board · ${M.check(decoded).slice(3).filter(Boolean).length} of 3 column clues met` : 'Unused code: included in the 16-state superposition, never marked as a solution.';
    document.querySelectorAll('[data-row]').forEach(el => { const row = Number(el.dataset.row); el.setAttribute('aria-pressed', String(el.dataset.code === (row === 0 ? code.slice(0, 2) : code[row + 1]))); });
    document.querySelectorAll('[data-encoded]').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.encoded === code)));
    renderComparison();
  }
  document.querySelectorAll('[data-row]').forEach(el => el.addEventListener('click', () => { const row = Number(el.dataset.row); code = row === 0 ? el.dataset.code + code.slice(2) : code.slice(0, row + 1) + el.dataset.code + code.slice(row + 2); renderEncoding(); }));
  document.querySelectorAll('[data-encoded]').forEach(el => el.addEventListener('click', () => { code = el.dataset.encoded; renderEncoding(); }));
  $('compare-mid').addEventListener('click', () => { compareFinal = false; renderComparison(); });
  $('compare-final').addEventListener('click', () => { compareFinal = true; renderComparison(); });
  renderEncoding();

  // Both plots are drawn from one (possibly fractional, during animation) iteration.
  const explorers = [];
  document.querySelectorAll('.gn-grover').forEach((root, index) => {
    const n = Number(root.dataset.n), max = Number(root.dataset.max), optimal = Number(root.dataset.optimal);
    const vector = root.querySelector('.gn-vector'), plot = root.querySelector('.gn-probability');
    const slider = root.querySelector('input'), output = root.querySelector('.gn-iteration'), readout = root.querySelector('.gn-readout');
    const step = root.querySelector('[data-action="step"]'), play = root.querySelector('[data-action="play"]');
    let iteration = 0, shown = 0, raf = null, timer = null, animating = false, serial = 0;
    const cx = 180, cy = 166, radius = 112;
    const px = r => 48 + 285 * r / max, py = p => 278 - 224 * p;
    vector.innerHTML = `<title>${root.dataset.name} Grover state vector</title><defs><marker id="gn-arrow-${index}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path class="gn-vector-head" d="M 0 0 L 10 5 L 0 10 z"/></marker></defs><circle class="gn-circle" cx="${cx}" cy="${cy}" r="${radius}"/><line class="gn-axis" x1="38" y1="${cy}" x2="323" y2="${cy}"/><line class="gn-axis" x1="${cx}" y1="26" x2="${cx}" y2="306"/><text x="191" y="29">Solution (+y)</text><text x="300" y="155">+x</text><text x="37" y="155">−x</text><text x="190" y="305">−y</text><text x="180" y="329" text-anchor="middle">Wrong-state direction: x</text><g class="gn-trail"></g><line class="gn-guide gn-initial"/><line class="gn-vector-line" x1="${cx}" y1="${cy}" marker-end="url(#gn-arrow-${index})"/><text class="gn-angle" x="15" y="22"></text>`;
    const initial = M.grover(n, 0);
    const initialLine = vector.querySelector('.gn-initial');
    Object.entries({ x1: cx, y1: cy, x2: cx + radius * initial.x, y2: cy - radius * initial.y }).forEach(([key, value]) => initialLine.setAttribute(key, value));
    const curve = Array.from({ length: max * 30 + 1 }, (_, i) => { const r = i / 30; return `${i ? 'L' : 'M'}${px(r).toFixed(3)},${py(M.grover(n, r).probability).toFixed(3)}`; }).join(' ');
    plot.innerHTML = `<title>${root.dataset.name} theoretical success probability</title><text x="48" y="24">Success probability</text>${[0, .25, .5, .75, 1].map(p => `<line class="gn-grid-line" x1="48" x2="333" y1="${py(p)}" y2="${py(p)}"/><text x="39" y="${py(p) + 5}" text-anchor="end">${p * 100}%</text>`).join('')}${Array.from({ length: 8 }, (_, i) => max === 35 ? i * 5 : i).map(r => `<text x="${px(r)}" y="300" text-anchor="middle">${r}</text>`).join('')}<line class="gn-best" x1="${px(optimal)}" x2="${px(optimal)}" y1="45" y2="278"/><text x="${px(optimal)}" y="42" text-anchor="middle">Best integer: ${optimal}</text><path class="gn-curve" d="${curve}"/><line class="gn-guide gn-current-guide" y2="278"/><circle class="gn-point" r="5"/><text x="190" y="329" text-anchor="middle">Grover iterations</text>`;
    function draw(r) {
      shown = r;
      const state = M.grover(n, r);
      const line = vector.querySelector('.gn-vector-line');
      line.setAttribute('x2', cx + radius * state.x); line.setAttribute('y2', cy - radius * state.y);
      vector.querySelector('.gn-angle').textContent = `φ = ${(state.phi * 180 / Math.PI).toFixed(3)}°`;
      vector.querySelector('.gn-trail').innerHTML = Array.from({ length: Math.floor(r) }, (_, i) => { const s = M.grover(n, i); return `<circle class="gn-history" cx="${cx + radius * s.x}" cy="${cy - radius * s.y}" r="3"/>`; }).join('');
      const point = plot.querySelector('.gn-point'); point.setAttribute('cx', px(r)); point.setAttribute('cy', py(state.probability));
      const guide = plot.querySelector('.gn-current-guide'); guide.setAttribute('x1', px(r)); guide.setAttribute('x2', px(r)); guide.setAttribute('y1', py(state.probability));
      // Accessible descriptions and visible values settle at the same integer state.
      root.dataset.displayIteration = String(r);
      root.dataset.probability = String(state.probability);
      if (Number.isInteger(r)) {
        readout.textContent = `Iteration ${r} · Success ${(state.probability * 100).toFixed(3)}% · (x, y) = (${state.x.toFixed(4)}, ${state.y.toFixed(4)})`;
        vector.setAttribute('aria-label', `Iteration ${r}: unit vector (${state.x.toFixed(5)}, ${state.y.toFixed(5)}), angle ${(state.phi * 180 / Math.PI).toFixed(6)} degrees`);
        plot.setAttribute('aria-label', `Iteration ${r}: theoretical success ${(state.probability * 100).toFixed(6)} percent; first peak at ${optimal}`);
      }
    }
    function pause() { clearInterval(timer); timer = null; play.textContent = 'Auto play'; play.setAttribute('aria-pressed', 'false'); }
    function cancelAnimation() { serial++; cancelAnimationFrame(raf); raf = null; animating = false; }
    function setIteration(value, animate) {
      cancelAnimation();
      iteration = Math.max(0, Math.min(max, value)); slider.value = iteration; output.value = iteration;
      step.disabled = iteration === max;
      if (iteration === max) pause();
      const from = shown, target = iteration, token = serial;
      if (!animate || reduced.matches || from === target) { draw(target); return; }
      animating = true;
      readout.textContent = `Rotating from iteration ${Math.round(from)} to ${target}…`;
      let start;
      function tick(now) {
        if (token !== serial) return;
        if (start === undefined) start = now;
        const t = Math.min(1, (now - start) / 420), eased = t * t * (3 - 2 * t);
        draw(t === 1 ? target : from + (target - from) * eased);
        if (t < 1) raf = requestAnimationFrame(tick);
        else { animating = false; raf = null; }
      }
      raf = requestAnimationFrame(tick);
    }
    step.addEventListener('click', () => { pause(); if (!animating && iteration < max) setIteration(iteration + 1, true); });
    slider.addEventListener('input', () => { pause(); setIteration(Number(slider.value), false); });
    root.querySelector('[data-action="reset"]').addEventListener('click', () => { pause(); setIteration(0, false); });
    play.addEventListener('click', () => {
      if (timer) { pause(); return; }
      if (iteration === max) setIteration(0, false);
      play.textContent = 'Pause'; play.setAttribute('aria-pressed', 'true');
      timer = setInterval(() => { if (!animating) setIteration(iteration + 1, true); }, 900);
    });
    explorers.push({ pause, settle: () => setIteration(iteration, false) });
    draw(0);
  });
  function pauseAll() { stopOracle(); explorers.forEach(explorer => { explorer.pause(); explorer.settle(); }); }
  document.addEventListener('visibilitychange', () => { if (document.hidden) pauseAll(); });
  window.addEventListener('pagehide', pauseAll);
  reduced.addEventListener('change', pauseAll);
})();
