---
layout: page
title: "Solving a 3×3 Nonogram with Grover’s Algorithm"
permalink: /projects/grover-nonogram/
---

**Quantum Computing Course · Midterm and Final Presentations**

This project began by turning a 3×3 Nonogram into a Grover search problem. At midterm, we built a 12-qubit circuit and designed a reversible oracle to check every clue. For the final presentation, we encoded the row clues into the search states themselves, reducing the circuit to six qubits.

| | Midterm | Final |
| --- | --- | --- |
| Data register | 9 cell qubits; 512 boards | 4 row-encoding qubits; 16 states |
| Oracle counter | 3 qubits; counts 6 row and column clues | 2 qubits; counts 3 column clues |
| Total qubits | 12 | 6 (50% fewer) |
| Grover iterations | 17 | 3 |
| Theoretical success probability | 99.945% | 96.132% |

## The puzzle

A Nonogram’s row and column clues specify the lengths of consecutive runs of filled cells. Separate runs must have at least one empty cell between them. Our puzzle has row clues **[1], [2], [2]** and column clues **[1], [2], [1, 1]**. Its nine binary cells define **512 possible boards**, with one board satisfying all six clues.

## Midterm: Building the Grover oracle

The midterm circuit used **12 qubits**: one data qubit for each of the nine cells and three counter qubits to record how many of the six clues a candidate board satisfies. Hadamard gates prepared an equal superposition over all 512 boards.

For each row and column, the oracle checked the patterns allowed by its clue. For example, a three-cell line with clue [2] accepts 110 or 011. X gates temporarily mapped a matching pattern to all-one controls, and controlled increment gates updated the counter. The X gates then restored the cell values.

Only the valid board makes the counter reach six, encoded as 110. The oracle flipped the phase of that state and ran the counting operations in reverse, returning the counter to 000. This **uncomputation** left the board unchanged apart from the solution’s phase. A diffusion step on the nine data qubits then amplified that marked board’s probability.

With one solution among 512 candidates, the theoretical success probability after **r** iterations is **sin²((2r + 1)θ)**, where **sin θ = 1/√512**. The midterm presentation reports a theoretical success probability of about **99.945%** after 17 iterations in the ideal model.

![Theoretical and ideal-simulator success probability across 0 to 35 Grover iterations, peaking near iteration 17]({{ "/assets/images/projects/grover-nonogram-probability.png" | relative_url }}?v={{ site.github.build_revision }})

A separate ideal-simulator sweep shown above used 1,024 shots per iteration count. At 17 iterations, it recorded the correct board in 1,024 out of 1,024 shots. This finite-sample result is distinct from the theoretical probability.

### Midterm presentation

<iframe src="{{ "/assets/files/grover-nonogram.pdf" | relative_url }}?v={{ site.github.build_revision }}#view=FitH" title="Midterm presentation: building the Grover oracle for a 3×3 Nonogram" loading="lazy" style="display: block; width: 100%; height: 70vh; min-height: 360px; box-sizing: border-box; border: 1px solid #848796; border-radius: 0.35rem;"></iframe>

<p><a href="{{ "/assets/files/grover-nonogram.pdf" | relative_url }}?v={{ site.github.build_revision }}" target="_blank" rel="noopener">Open the midterm presentation (PDF)</a></p>

## Final: Reducing the qubit count

The final circuit **builds the row constraints into its encoding**. The first row’s [1] clue allows 100, 010, or 001, represented by two qubits. Each of the other rows has a [2] clue and allows only 110 or 011, represented by one qubit each. Thus, four data qubits encode the **12 row-valid combinations**. Their equal superposition still contains **16 basis states**; the four unused codes are not marked as solutions.

Because the encoded boards already satisfy all row clues, the final oracle checks only the **three column clues**. Two counter qubits can count from zero to three. The oracle temporarily decodes the encoded row bits into the cell values needed for each column check, increments the counter for a matching column, marks a count of three with a phase flip, and reverses the checks and decoding. Diffusion then acts on the four encoded data qubits.

The smaller search register changes the Grover rotation angle, so the final circuit uses **three iterations**. Its theoretical ideal success probability is **96.132%**, compared with **99.945%** for the 12-qubit baseline after 17 iterations. In an ideal-simulator run, the final circuit measured the correct board **992 times in 1,024 shots (96.875%)**. The measured state 0001 decodes to rows 001, 110, and 011—the same solution as in the midterm circuit. The theory and the finite-sample result are separate; the lower theoretical peak reflects the larger, discrete Grover rotation steps in a 16-state search space.

### Final presentation

<iframe src="{{ "/assets/files/grover-nonogram-final.pdf" | relative_url }}?v={{ site.github.build_revision }}#view=FitH" title="Final presentation: reducing the Nonogram Grover circuit from 12 to 6 qubits" loading="lazy" style="display: block; width: 100%; height: 70vh; min-height: 360px; box-sizing: border-box; border: 1px solid #848796; border-radius: 0.35rem;"></iframe>

<p><a href="{{ "/assets/files/grover-nonogram-final.pdf" | relative_url }}?v={{ site.github.build_revision }}" target="_blank" rel="noopener">Open the final presentation (PDF)</a> · <a href="{{ "/assets/files/grover-nonogram-final.pptx" | relative_url }}?v={{ site.github.build_revision }}" download>Download the original PowerPoint</a></p>

[← Back to Projects]({{ "/projects/" | relative_url }})
