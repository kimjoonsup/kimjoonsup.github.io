---
layout: page
title: "Solving a 3×3 Nonogram with Grover’s Algorithm"
permalink: /projects/grover-nonogram/
page_class: grover-page
grover_interactive: true
---

<p><strong>Quantum Computing Course · Midterm and Final Presentations</strong></p>
<p>This project began by turning a 3×3 Nonogram into a Grover search problem. At midterm, we built a 12-qubit circuit and designed a reversible oracle to check every clue. For the final presentation, we encoded the row clues into the search states themselves, reducing the circuit to six qubits.</p>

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
</div>

<section id="midterm" class="gn-chapter">
<h2>Midterm: Building the Grover oracle</h2>
<p>The midterm circuit used <strong>12 qubits</strong>: one data qubit for each of the nine cells and three counter qubits to record how many of the six clues a candidate board satisfies. Hadamard gates prepared an equal superposition over all 512 boards.</p>
<p>Only the valid board makes the counter reach six, encoded as 110. The oracle flipped the phase of that state and ran the counting operations in reverse, returning the counter to 000. This <strong>uncomputation</strong> left the board unchanged apart from the solution’s phase. A diffusion step on the nine data qubits then amplified that marked board’s probability.</p>

<p>The midterm presentation reports a theoretical success probability of about <strong>99.945%</strong> after <strong>17 iterations</strong> in the ideal model.</p>
{% include grover-explorer.html name="Midterm" n=512 max=35 optimal=17 %}
<p>At 17 iterations, the ideal simulator recorded the correct board in <strong>1,024 out of 1,024 shots</strong>. This finite-sample result is distinct from the theoretical probability.</p>
<div class="gn-material">
<h3>Midterm presentation</h3>
<iframe src="{{ '/assets/files/grover-nonogram.pdf' | relative_url }}?v={{ site.github.build_revision }}#view=FitH" title="Midterm presentation: the 12-qubit Nonogram circuit" loading="lazy"></iframe><p><a href="{{ '/assets/files/grover-nonogram.pdf' | relative_url }}?v={{ site.github.build_revision }}" target="_blank" rel="noopener">Open the midterm presentation (PDF)</a></p>
</div>
</section>

<section id="final" class="gn-chapter">
<h2>Final: Reducing the qubit count</h2>
<p>The final circuit <strong>builds the row constraints into its encoding</strong>. The first row’s [1] clue allows 100, 010, or 001, represented by two qubits. Each of the other rows has a [2] clue and allows only 110 or 011, represented by one qubit each. Thus, four data qubits encode the <strong>12 row-valid combinations</strong>. Their equal superposition still contains <strong>16 basis states</strong>; the four unused codes are not marked as solutions.</p>
<p>Because the encoded boards already satisfy all row clues, the final oracle checks only the <strong>three column clues</strong>. Two counter qubits can count from zero to three.</p>

<p>The smaller search register changes the Grover rotation angle, so the final circuit uses <strong>three iterations</strong>. Its theoretical ideal success probability is <strong>96.132%</strong>, compared with <strong>99.945%</strong> for the 12-qubit baseline after 17 iterations.</p>
{% include grover-explorer.html name="Final" n=16 max=7 optimal=3 %}
<p>In an ideal-simulator run, the final circuit measured the correct board <strong>992 times in 1,024 shots (96.875%)</strong>. The lower theoretical peak reflects the larger, discrete Grover rotation steps in a 16-state search space.</p>
<div class="gn-material">
<h3>Final presentation</h3>
<iframe src="{{ '/assets/files/grover-nonogram-final.pdf' | relative_url }}?v={{ site.github.build_revision }}#view=FitH" title="Final presentation: the 6-qubit row-encoded circuit" loading="lazy"></iframe><p><a href="{{ '/assets/files/grover-nonogram-final.pdf' | relative_url }}?v={{ site.github.build_revision }}" target="_blank" rel="noopener">Open the final presentation (PDF)</a> · <a href="{{ '/assets/files/grover-nonogram-final.pptx' | relative_url }}?v={{ site.github.build_revision }}" download>Download the original PowerPoint</a></p>
</div>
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
