---
layout: page
title: "Solving a 3×3 Nonogram with Grover’s Algorithm"
permalink: /projects/grover-nonogram/
page_class: grover-page
grover_interactive: true
---

<p class="gn-eyebrow">Quantum Computing Course · Midterm &amp; Final</p>
<p class="gn-lead">One puzzle, two ways to represent it. First, we built a quantum search that checks every clue. Then, we used the puzzle’s structure to cut the circuit from 12 qubits to 6.</p>
<div class="gn-intro-grid">
  <a class="gn-summary" href="#midterm"><span class="gn-eyebrow">Midterm · Build the search</span><strong>One qubit per cell</strong><span>Check every row and column with a reversible Oracle.</span><b>12 qubits</b></a>
  <a class="gn-summary" href="#final"><span class="gn-eyebrow">Final · Rethink the encoding</span><strong>Encode the row clues</strong><span>Search a smaller space with a simpler Oracle.</span><b>6 qubits</b></a>
</div>
<nav class="gn-jump" aria-label="On this page"><a href="#midterm">Midterm</a><a href="#final">Final</a><a href="#comparison">Comparison &amp; materials</a></nav>
<noscript><p>Enable JavaScript to use the interactive boards and graphs. All explanations, results, and presentation downloads remain available below.</p></noscript>

<section id="midterm" class="gn-chapter">
<p class="gn-eyebrow">Midterm presentation</p>
<h2>How can a Nonogram become a quantum search problem?</h2>
<h3>Start with the puzzle</h3>
<p>A clue gives the lengths of consecutive runs of filled cells. <strong>[2]</strong> means two adjacent filled cells. <strong>[1, 1]</strong> means two single filled cells with at least one empty cell between them. Try the same puzzle used in the project.</p>
<div class="gn-lab">
  <div class="gn-lab-heading"><h4>Your 3×3 Nonogram</h4><span>Fill a cell with a click, tap, Space, or Enter</span></div>
  <div class="gn-board-layout"><div id="puzzle-board" class="gn-board" role="group" aria-label="Editable Nonogram with row and column clues"></div><div><p>Rows: <strong>[1], [2], [2]</strong><br>Columns: <strong>[1], [2], [1, 1]</strong></p><p><strong>✓ Met</strong> means the current line matches its clue. <strong>○ Pending</strong> means it does not match yet; an unfinished line is not a mistake.</p><p id="puzzle-status" role="status" aria-live="polite"></p></div></div>
  <div class="gn-controls"><button type="button" id="puzzle-reset">Clear board</button><button type="button" id="puzzle-hint">Give me a hint</button><button type="button" id="puzzle-solution">Show solution</button><a href="#representation">Continue to the encoding</a></div>
</div>
<p class="gn-takeaway">The task is to find a board that satisfies all six clues at once.</p>

<h3 id="representation">Represent one board with nine bits</h3>
<p>Each cell becomes a data qubit: empty is 0, filled is 1. Nine binary cells give <strong>2⁹ = 512 boards</strong>. Hadamard gates prepare a uniform superposition over all 512 candidates.</p>
<div class="gn-lab">
  <div class="gn-lab-heading"><h4>The same board, written as bits</h4><span>Row by row · q0 through q8</span></div>
  <div id="board-bits" class="gn-bits" role="group" aria-label="Nine cell bits; activate a bit to toggle its cell"></div>
  <p class="gn-note">Hover or focus a bit to locate its cell above. This display follows the presentation’s cell order, q0…q8, rather than reversing it into a measurement-library bitstring.</p>
  <label class="gn-slider">Browse a candidate <output id="candidate-number">0 / 511</output><input id="candidate-range" type="range" min="0" max="511" value="0" aria-label="Choose one of 512 candidate boards"></label>
  <div id="candidate-map" class="gn-candidate-map" role="img" aria-label="512 squares, one per possible board"></div>
  <p class="gn-note">Each small square is one complete board. The outlined square is the board you are editing; the slider loads another candidate.</p>
</div>
<p class="gn-takeaway">Your edited board illustrates one basis state. The quantum search starts with all 512 states in equal superposition.</p>

<h3>Let the Oracle check the clues</h3>
<p>The Oracle checks three rows and three columns, incrementing a counter for each match. Three counter qubits hold values from 0 to 7, enough to count all six clues. Try the check with your current board.</p>
<div class="gn-lab" id="mid-oracle">
  <div class="gn-lab-heading"><h4>A reversible clue check</h4><span>9 data + 3 counter qubits</span></div>
  <div class="gn-oracle-layout"><div id="oracle-board" class="gn-mini-board" role="img" aria-label="Current board being checked"></div><ol id="oracle-checks" class="gn-checks"></ol></div>
  <p class="gn-counter">Counter <output id="oracle-counter">000 · 0 / 6</output></p>
  <p id="oracle-status" role="status" aria-live="polite">Ready to check your board.</p>
  <div class="gn-controls"><button type="button" id="oracle-run">Check this board</button><button type="button" id="oracle-next">Next step</button><button type="button" id="oracle-reset">Reset check</button></div>
  <p class="gn-note">The animation follows one basis-state branch; the quantum Oracle applies the same reversible logic coherently to every branch. Editing the board resets this walkthrough.</p>
  <details><summary>What happens inside the Oracle?</summary><p>X gates temporarily map accepted patterns to all-one controls. Controlled increments count matching clues. Only count 6 (110) triggers the solution’s phase flip. The checks then run in reverse, restoring the counter to 000 without erasing the phase mark.</p><p>A phase flip changes an amplitude’s sign, so its squared magnitude—and therefore its measurement probability—stays the same. Diffusion subsequently turns this phase difference into a probability change.</p></details>
</div>
<p class="gn-takeaway">The Oracle marks the solution by phase and uncomputes its work; Diffusion is what turns that mark into amplification.</p>

<h3>Rotate the state toward the solution</h3>
<p>Run one full Grover iteration at a time. The arrow shows amplitudes; the curve shows the square of the solution amplitude. Keep going beyond iteration 17 to see the probability fall again.</p>
{% include grover-explorer.html name="Midterm" n=512 max=35 optimal=17 %}
<p class="gn-takeaway">Small rotations need 17 iterations to reach the first peak: approximately 99.945% theoretical success.</p>

<h3>Midterm result</h3>
<p><strong>9 data qubits + 3 counter qubits = 12 qubits.</strong> After 17 Grover iterations, the ideal theory gives 99.945% success. A separate ideal-simulator run measured the solution <strong>1,024 times in 1,024 shots</strong>; that finite sample does not make the theoretical probability 100%.</p>
<details class="gn-material"><summary>View the midterm experiment and presentation</summary><img src="{{ '/assets/images/projects/grover-nonogram-probability.png' | relative_url }}" alt="Theoretical and ideal-simulator probabilities over 0 to 35 iterations; the first peak is near 17" loading="lazy"><iframe src="{{ '/assets/files/grover-nonogram.pdf' | relative_url }}?v={{ site.github.build_revision }}#view=FitH" title="Midterm presentation: the 12-qubit Nonogram circuit" loading="lazy"></iframe></details>
<p><a href="{{ '/assets/files/grover-nonogram.pdf' | relative_url }}?v={{ site.github.build_revision }}" target="_blank" rel="noopener">Open the midterm presentation (PDF)</a></p>
</section>

<section id="final" class="gn-chapter">
<p class="gn-eyebrow">Final presentation</p>
<h2>Can known puzzle structure reduce the quantum resources?</h2>
<h3>Do we need to search boards that already violate the row clues?</h3>
<p>The midterm search includes every possible board and checks every clue. But the row clues already tell us which patterns can occur. What if we encode only those patterns?</p>
<div class="gn-lab">
  <div class="gn-lab-heading"><h4>Filter the 512 boards</h4><span>Use the row clues one at a time</span></div>
  <div class="gn-controls"><button type="button" id="filter-next">Apply row 1 constraint</button><button type="button" id="filter-reset">Reset constraints</button></div>
  <p id="filter-status" role="status" aria-live="polite">512 boards · no row constraints applied</p>
  <div id="filter-map" class="gn-candidate-map" role="img" aria-label="512 candidate boards before applying row constraints"></div>
  <p>Row 1 [1]: <code>100</code>, <code>010</code>, <code>001</code><br>Row 2 [2]: <code>110</code>, <code>011</code><br>Row 3 [2]: <code>110</code>, <code>011</code></p>
</div>
<p class="gn-takeaway">Applying all three row clues leaves 3 × 2 × 2 = 12 valid boards.</p>

<h3>Encode row patterns instead of individual cells</h3>
<p>Two qubits choose the first row; one qubit chooses each remaining row. Select a pattern to see the resulting board and its four-bit code.</p>
<div class="gn-lab">
  <div class="gn-lab-heading"><h4>From rows to four data qubits</h4><span>Bit order: a b c d</span></div>
  <div class="gn-encoding-layout"><div id="row-patterns"></div><div><div id="encoded-board" class="gn-mini-board" role="img" aria-label="Board decoded from the selected row patterns"></div><p class="gn-code">Code <output id="encoded-code">1000</output></p><p id="encoded-status" role="status" aria-live="polite"></p></div></div>
  <details><summary>Check the source encoding</summary><p>Final presentation, slides 4–7 and 21: <strong>ab = 10, 01, 00</strong> represents row 1 = 100, 010, 001. For rows 2 and 3, <strong>c or d = 0, 1</strong> represents 110, 011. Strings here follow the slides’ <strong>a b c d</strong> order. The measured solution is <strong>0001</strong>, decoding to rows 001, 110, 011.</p></details>
  <h4>12 boards, but 16 prepared basis states</h4>
  <p>Four Hadamard gates prepare all <strong>2⁴ = 16 codes</strong> uniformly. Twelve encode row-valid boards; four beginning with <strong>11</strong> are unused. Select any code below, including an unused one.</p>
  <div id="encoding-codes" class="gn-code-grid" role="group" aria-label="All sixteen encoded basis states"></div>
</div>
<p class="gn-takeaway">The final Grover search uses N = 16, not N = 12. Unused codes remain in the search space but are never marked as solutions.</p>

<h3>A smaller Oracle, too</h3>
<p>Valid row codes already satisfy the row clues, so the final Oracle only checks the three columns. Two counter qubits can count from 0 to 3. Compare the checks for the row pattern you selected above.</p>
<div class="gn-lab">
  <div class="gn-controls" role="group" aria-label="Choose Oracle design"><button type="button" id="compare-mid" aria-pressed="false">Midterm: six checks</button><button type="button" id="compare-final" aria-pressed="true">Final: three checks</button></div>
  <div id="compare-checks" class="gn-compare-checks"></div>
  <p id="compare-status" role="status" aria-live="polite"></p>
  <details><summary>Column decoding and unused codes</summary><p>The circuit temporarily decodes the bits needed for a column, counts a match, then undoes the decoding. In a b c d order, column 1 checks for exactly one filled cell in (a, ¬c, ¬d). Column 2 matches when b = 0. Column 3 uses CNOT(b, a) followed by X(a), so its predicate is a = b, c = 0, d = 1 (final slides 11–17). Among valid row codes, a = b means ab = 00.</p><p>An unused ab = 11 code can pass some individual predicates, but it always fails column 2. It can never reach count 3, so the phase flip cannot mark it. After marking count 3, all checks are reversed to restore the counter to 00.</p></details>
</div>
<p class="gn-takeaway">Encoding the row constraints removes three checks and reduces the counter from three qubits to two.</p>

<h3>Run Grover again in the smaller space</h3>
<p>With N = 16, each iteration makes a larger rotation. At iteration 3, the vector passes the positive y-axis slightly; its success probability is about 96.132%, not 100%.</p>
{% include grover-explorer.html name="Final" n=16 max=7 optimal=3 %}
<p class="gn-takeaway">Three larger rotations replace seventeen smaller ones; a fourth iteration already lowers success to about 58.170%.</p>

<h3>Final result</h3>
<p><strong>4 data qubits + 2 counter qubits = 6 qubits.</strong> Three iterations give 96.132% theoretical success. The ideal simulator measured the solution <strong>992 times in 1,024 shots (96.875%)</strong>. The larger discrete rotation steps explain the lower first theoretical peak.</p>
<details class="gn-material"><summary>View the final presentation</summary><iframe src="{{ '/assets/files/grover-nonogram-final.pdf' | relative_url }}?v={{ site.github.build_revision }}#view=FitH" title="Final presentation: the 6-qubit row-encoded circuit" loading="lazy"></iframe></details>
<p><a href="{{ '/assets/files/grover-nonogram-final.pdf' | relative_url }}?v={{ site.github.build_revision }}" target="_blank" rel="noopener">Open the final presentation (PDF)</a> · <a href="{{ '/assets/files/grover-nonogram-final.pptx' | relative_url }}?v={{ site.github.build_revision }}" download>Download the original PowerPoint</a></p>
</section>

<section id="comparison" class="gn-chapter">
<p class="gn-eyebrow">What changed</p>
<h2>Better representation, fewer resources</h2>
<div class="gn-table-wrap" role="region" aria-label="Midterm and final resource comparison" tabindex="0">
<table><thead><tr><th scope="col">Resource</th><th scope="col">Midterm</th><th scope="col">Final</th><th scope="col">Why it changes</th></tr></thead><tbody>
<tr><th scope="row">Data qubits</th><td>9</td><td>4</td><td>Encode row patterns instead of nine cells.</td></tr>
<tr><th scope="row">Counter qubits</th><td>3</td><td>2</td><td>Count three column clues instead of all six clues.</td></tr>
<tr><th scope="row">Total qubits</th><td>12</td><td>6</td><td>Both registers become smaller.</td></tr>
<tr><th scope="row">Prepared basis states</th><td>512</td><td>16</td><td>Uniform preparation on nine vs. four data qubits.</td></tr>
<tr><th scope="row">Grover iterations</th><td>17</td><td>3</td><td>Larger rotation per iteration; best integer in the first peak.</td></tr>
<tr><th scope="row">Theoretical success</th><td>99.945%</td><td>96.132%</td><td>Discrete rotations land at different distances from the y-axis.</td></tr>
<tr><th scope="row">Observed simulator success</th><td>1,024 / 1,024</td><td>992 / 1,024<br>(96.875%)</td><td>Finite samples, separate from the theoretical probabilities.</td></tr>
</tbody></table></div>
<p>Fewer qubits and iterations do not imply the same proportional reduction in execution time. Gate decomposition, circuit depth, and hardware costs also matter.</p>
<h3>Project materials</h3>
<ul><li><a href="{{ '/assets/files/grover-nonogram.pdf' | relative_url }}?v={{ site.github.build_revision }}" download>Download midterm slides (PDF)</a></li><li><a href="{{ '/assets/files/grover-nonogram-final.pdf' | relative_url }}?v={{ site.github.build_revision }}" download>Download final slides (PDF)</a></li><li><a href="{{ '/assets/files/grover-nonogram-final.pptx' | relative_url }}?v={{ site.github.build_revision }}" download>Download final slides (PowerPoint)</a></li></ul>
</section>
<p><a href="{{ '/projects/' | relative_url }}">Back to Projects</a></p>
