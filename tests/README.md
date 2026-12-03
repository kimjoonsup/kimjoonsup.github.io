# Grover Nonogram validation

Run the dependency-free model tests with Node.js:

```sh
node --test tests/grover-model.test.cjs
```

The tests enumerate all 512 boards and all 16 final codes, verify reversible
counter traces, check the reference angles/probabilities, and independently
simulate Oracle and Diffusion on the full amplitude arrays.

Encoding references: `assets/files/grover-nonogram-final.pdf`, slides 4–7,
11–17, and 21. Displayed final codes use `a b c d` order. The column-3
CNOT/X decoder implements `a === b`, including for unused codes; column 2
rejects every `ab = 11` code.

Build and serve with the repository's Jekyll environment:

```sh
bundle install
bundle exec jekyll serve
```

Open `/projects/grover-nonogram/`. Check the board, bit buttons, clue feedback,
hint, solution, and candidate slider; run the Oracle through phase marking
and uncomputation, including a board edit while it is playing. Apply row
constraints (512 → 192 → 48 → 12), inspect valid and unused final codes, and
switch Oracle designs. For each Grover explorer, test stepping, slider,
autoplay, pause, reset during animation, rapid clicks, and iterations past
the first peak. Check keyboard-only controls, narrow screens, dark mode,
reduced motion, and the existing PDF/PowerPoint links.

During implementation, automated headless Chrome checks passed at desktop,
390px, and 320px widths against a temporary Liquid/Sass rendering of the
page. This does not replace the Jekyll build: the local system Ruby 2.6.10
cannot install the repository's Jekyll 4.4.1 (requires Ruby >= 2.7).
