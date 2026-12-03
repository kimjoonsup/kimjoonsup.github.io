---
layout: page
title: "Solving a 3×3 Nonogram with Grover’s Algorithm"
permalink: /projects/grover-nonogram/
page_class: grover-page
grover_interactive: true
---

<p><strong>Quantum Computing Course · Midterm and Final Presentations</strong></p>
<p>This project began by turning a 3×3 Nonogram into a Grover search problem. At midterm, we built a 12-qubit circuit and designed a reversible oracle to check every clue. For the final presentation, we encoded the row clues into the search states themselves, reducing the circuit to six qubits.</p>
<nav class="gn-jump" aria-label="On this page"><a href="#midterm">Midterm</a><a href="#final">Final</a><a href="#comparison">Comparison &amp; materials</a></nav>
<noscript><p>Enable JavaScript to use the interactive boards and graphs.</p></noscript>

<h2>The puzzle</h2>
<p>A Nonogram’s row and column clues specify the lengths of consecutive runs of filled cells. Separate runs must have at least one empty cell between them. Its nine binary cells define <strong>512 possible boards</strong>, with one board satisfying all six clues.</p>
<div class="gn-lab">
  <div class="gn-lab-heading"><h4>3×3 Nonogram</h4><span>Click or tap to fill a cell</span></div>
  <div class="gn-board-layout">
    <div id="puzzle-board" class="gn-board" role="group" aria-label="Editable Nonogram with row and column clues"></div>
    <div id="representation">
      <div id="board-bits" class="gn-bits" role="group" aria-label="Nine cell bits; activate a bit to toggle its cell"></div>
      <p class="gn-note">0 = empty · 1 = filled · q0…q8, row by row</p>
      <p id="puzzle-status" role="status" aria-live="polite"></p>
      <div class="gn-controls"><button type="button" id="puzzle-reset">Clear</button><button type="button" id="puzzle-hint">Hint</button><button type="button" id="puzzle-solution">Show solution</button></div>
    </div>
  </div>
  <details><summary>Browse the 512 boards</summary>
    <label class="gn-slider">Candidate <output id="candidate-number">0 / 511</output><input id="candidate-range" type="range" min="0" max="511" value="0" aria-label="Choose one of 512 candidate boards"></label>
    <div id="candidate-map" class="gn-candidate-map" role="img" aria-label="512 squares, one per possible board"></div>
    <p class="gn-note">One square per board; the outline marks your selection.</p>
  </details>
</div>

<section id="midterm" class="gn-chapter">
<h2>Midterm: Building the Grover oracle</h2>
<p>The midterm circuit used <strong>12 qubits</strong>: one data qubit for each of the nine cells and three counter qubits to record how many of the six clues a candidate board satisfies. Hadamard gates prepared an equal superposition over all 512 boards.</p>
<p>Only the valid board makes the counter reach six, encoded as 110. The oracle flipped the phase of that state and ran the counting operations in reverse, returning the counter to 000. This <strong>uncomputation</strong> left the board unchanged apart from the solution’s phase. A diffusion step on the nine data qubits then amplified that marked board’s probability.</p>
<details class="gn-interaction"><summary>Explore the oracle</summary>
  <div class="gn-lab" id="mid-oracle">
    <div class="gn-oracle-layout"><div id="oracle-board" class="gn-mini-board" role="img" aria-label="Current board being checked"></div><ol id="oracle-checks" class="gn-checks"></ol></div>
    <p class="gn-counter">Counter <output id="oracle-counter">000 · 0 / 6</output></p>
    <p id="oracle-status" role="status" aria-live="polite">Ready to check your board.</p>
    <div class="gn-controls"><button type="button" id="oracle-run">Check this board</button><button type="button" id="oracle-next">Next step</button><button type="button" id="oracle-reset">Reset check</button></div>
    <p class="gn-note">This follows your board’s branch. The quantum oracle checks all branches coherently.</p>
    <details><summary>Circuit details</summary><p>For each row and column, the oracle checked the patterns allowed by its clue. For example, a three-cell line with clue [2] accepts 110 or 011. X gates temporarily mapped a matching pattern to all-one controls, and controlled increment gates updated the counter. The X gates then restored the cell values.</p><p>A phase flip changes an amplitude’s sign, not its measurement probability. Diffusion turns the phase difference into a probability change.</p></details>
  </div>
</details>

<p>The midterm presentation reports a theoretical success probability of about <strong>99.945%</strong> after <strong>17 iterations</strong> in the ideal model.</p>
{% include grover-explorer.html name="Midterm" n=512 max=35 optimal=17 %}
<p>At 17 iterations, the ideal simulator recorded the correct board in <strong>1,024 out of 1,024 shots</strong>. This finite-sample result is distinct from the theoretical probability.</p>
<details class="gn-material"><summary>Midterm presentation &amp; simulation results</summary><img src="{{ '/assets/images/projects/grover-nonogram-probability.png' | relative_url }}" alt="Theoretical and ideal-simulator probabilities over 0 to 35 iterations; the first peak is near 17" loading="lazy"><iframe src="{{ '/assets/files/grover-nonogram.pdf' | relative_url }}?v={{ site.github.build_revision }}#view=FitH" title="Midterm presentation: the 12-qubit Nonogram circuit" loading="lazy"></iframe><p><a href="{{ '/assets/files/grover-nonogram.pdf' | relative_url }}?v={{ site.github.build_revision }}" target="_blank" rel="noopener">Open the midterm presentation (PDF)</a></p></details>
</section>

<section id="final" class="gn-chapter">
<h2>Final: Reducing the qubit count</h2>
<p>The final circuit <strong>builds the row constraints into its encoding</strong>. The first row’s [1] clue allows 100, 010, or 001, represented by two qubits. Each of the other rows has a [2] clue and allows only 110 or 011, represented by one qubit each. Thus, four data qubits encode the <strong>12 row-valid combinations</strong>. Their equal superposition still contains <strong>16 basis states</strong>; the four unused codes are not marked as solutions.</p>
<div class="gn-lab">
  <div class="gn-lab-heading"><h4>Row encoding</h4><span>4 data qubits · a b c d</span></div>
  <div class="gn-encoding-layout"><div id="row-patterns"></div><div><div id="encoded-board" class="gn-mini-board" role="img" aria-label="Board decoded from the selected row patterns"></div><p class="gn-code">Code <output id="encoded-code">1000</output></p><p id="encoded-status" role="status" aria-live="polite"></p></div></div>
  <details><summary>Apply the row constraints</summary>
    <div class="gn-controls"><button type="button" id="filter-next">Apply row 1 constraint</button><button type="button" id="filter-reset">Reset constraints</button></div>
    <p id="filter-status" role="status" aria-live="polite">512 boards · no row constraints applied</p>
    <div id="filter-map" class="gn-candidate-map" role="img" aria-label="512 candidate boards before applying row constraints"></div>
  </details>
  <details><summary>Inspect all 16 codes</summary>
    <div id="encoding-codes" class="gn-code-grid" role="group" aria-label="All sixteen encoded basis states"></div>
    <p class="gn-note">Final slides 4–7 and 21 use a b c d order. Code 0001 decodes to rows 001, 110, 011.</p>
  </details>
</div>

<p>Because the encoded boards already satisfy all row clues, the final oracle checks only the <strong>three column clues</strong>. Two counter qubits can count from zero to three.</p>
<details class="gn-interaction"><summary>Compare the oracles</summary>
  <div class="gn-lab">
    <div class="gn-controls" role="group" aria-label="Choose Oracle design"><button type="button" id="compare-mid" aria-pressed="false">Midterm: six checks</button><button type="button" id="compare-final" aria-pressed="true">Final: three checks</button></div>
    <div id="compare-checks" class="gn-compare-checks"></div>
    <p id="compare-status" role="status" aria-live="polite"></p>
    <details><summary>Circuit details</summary><p>The oracle temporarily decodes the encoded row bits into the cell values needed for each column check, increments the counter for a matching column, marks a count of three with a phase flip, and reverses the checks and decoding. Diffusion then acts on the four encoded data qubits.</p><p>Column 1 checks for exactly one filled cell in (a, ¬c, ¬d). Column 2 matches when b = 0. Column 3 uses CNOT(b, a) followed by X(a): a = b, c = 0, d = 1 (final slides 11–17). Unused ab = 11 codes always fail column 2 and cannot be marked.</p></details>
  </div>
</details>

<p>The smaller search register changes the Grover rotation angle, so the final circuit uses <strong>three iterations</strong>. Its theoretical ideal success probability is <strong>96.132%</strong>, compared with <strong>99.945%</strong> for the 12-qubit baseline after 17 iterations.</p>
{% include grover-explorer.html name="Final" n=16 max=7 optimal=3 %}
<p>In an ideal-simulator run, the final circuit measured the correct board <strong>992 times in 1,024 shots (96.875%)</strong>. The lower theoretical peak reflects the larger, discrete Grover rotation steps in a 16-state search space.</p>
<details class="gn-material"><summary>Final presentation</summary><iframe src="{{ '/assets/files/grover-nonogram-final.pdf' | relative_url }}?v={{ site.github.build_revision }}#view=FitH" title="Final presentation: the 6-qubit row-encoded circuit" loading="lazy"></iframe><p><a href="{{ '/assets/files/grover-nonogram-final.pdf' | relative_url }}?v={{ site.github.build_revision }}" target="_blank" rel="noopener">Open the final presentation (PDF)</a> · <a href="{{ '/assets/files/grover-nonogram-final.pptx' | relative_url }}?v={{ site.github.build_revision }}" download>Download the original PowerPoint</a></p></details>
</section>

<section id="comparison" class="gn-chapter">
<h2>Comparison &amp; materials</h2>
<div class="gn-table-wrap" role="region" aria-label="Midterm and final resource comparison" tabindex="0">
<table><thead><tr><th scope="col">Resource</th><th scope="col">Midterm</th><th scope="col">Final</th></tr></thead><tbody>
<tr><th scope="row">Data register</th><td>9 cell qubits</td><td>4 row-encoding qubits</td></tr>
<tr><th scope="row">Oracle counter</th><td>3 qubits · 6 clues</td><td>2 qubits · 3 clues</td></tr>
<tr><th scope="row">Total qubits</th><td>12</td><td>6</td></tr>
<tr><th scope="row">Prepared basis states</th><td>512</td><td>16</td></tr>
<tr><th scope="row">Grover iterations</th><td>17</td><td>3</td></tr>
<tr><th scope="row">Theoretical success</th><td>99.945%</td><td>96.132%</td></tr>
</tbody></table></div>
<p class="gn-note">Iterations are the best integer choices in the first amplification peak. Resource reductions do not imply proportional runtime reductions.</p>
<p><a href="{{ '/assets/files/grover-nonogram.pdf' | relative_url }}?v={{ site.github.build_revision }}" download>Midterm PDF</a> · <a href="{{ '/assets/files/grover-nonogram-final.pdf' | relative_url }}?v={{ site.github.build_revision }}" download>Final PDF</a> · <a href="{{ '/assets/files/grover-nonogram-final.pptx' | relative_url }}?v={{ site.github.build_revision }}" download>Final PowerPoint</a></p>
</section>
<p><a href="{{ '/projects/' | relative_url }}">Back to Projects</a></p>
