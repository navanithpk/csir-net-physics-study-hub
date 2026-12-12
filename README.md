# Physics Study Hub

An offline, self-paced study app for the **CSIR-UGC NET/JRF exam in Physical Sciences**. It's plain HTML, CSS and JavaScript, so it needs no install, no server and no internet.

What's inside:
- **Step-by-step lessons**: one idea per step. Each step has a worked example revealed one line at a time, then a "your turn" problem to do on paper. Real CSIR questions are solved in each lesson.
- **Review cards**: spaced-repetition flashcards that unlock as you reach each lesson step.
- **Gym**: endless random practice problems with step-by-step solutions.
- **Formula sheets** you can print.

Lessons so far:
- Module 0, Higher Secondary Foundations: lessons 0.01–0.02 (friction & inclined planes; torque, equilibrium & net acceleration) and a JEE-level problem suite. Moment of inertia, rolling, capacitance, RC/RL, AC & LCR resonance and LC oscillations are planned.
- Module 1, Mathematical Methods: lessons 01–09.
- Module 2, Classical Mechanics: lessons 2.01–2.04.
- Module 3, Electromagnetic Theory: lesson 3.01 (electrostatics: Gauss's law, potential & energy). Lessons 3.02–3.09 are planned.
- Module 4, Quantum Mechanics: lessons 4.01–4.06 (the wave function; stationary states & the infinite well; the harmonic oscillator; free particle, wells, barriers & tunnelling; operators, commutators & Dirac notation; angular momentum & spin).
- Module 5, Thermodynamics & Statistical Physics: lessons 5.01–5.02 (the laws of thermodynamics: heat, work & entropy; thermodynamic potentials & Maxwell relations). Lessons 5.03–5.08 are planned.
- Module 9, Nuclear & Particle Physics: lessons 9.01–9.02 (nuclear properties: size, mass, binding energy, the semi-empirical mass formula & the most stable isobar; the nucleon–nucleon force & the deuteron). Lessons 9.03–9.08 are planned.
- Module 8, Condensed Matter: lessons 8.01–8.08, module complete (crystal structure; reciprocal lattice & X-ray diffraction; phonons & heat capacity; free-electron model; band theory; semiconductors; magnetism; superconductivity).

## Run it

You need only a web browser. **Chrome, Edge or another Chromium browser is best.** Firefox and Safari work too, but the "progress file" backup button needs Chromium.

### 1. Get the files

Pick one way:
- **Download the ZIP**: on the GitHub page, click **Code → Download ZIP**. Then unzip it.
- **Or use git**:
  ```
  git clone https://github.com/navanithpk/csir-net-physics-study-hub.git
  ```

### 2. Open the app

Open `study-hub/index.html` in your browser.

**Windows**
- Double-click `study-hub\index.html`.
- Optional: make an app-style window. Create a desktop shortcut with this target (change the path to where you unzipped it):
  ```
  "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --app="file:///C:/path/to/csir-net-physics-study-hub/study-hub/index.html"
  ```

**macOS**
- Double-click `study-hub/index.html`, or in Terminal:
  ```
  open study-hub/index.html
  ```
- To use Chrome: `open -a "Google Chrome" study-hub/index.html`

**Linux**
- Double-click `study-hub/index.html` in your file manager, or:
  ```
  xdg-open study-hub/index.html
  ```

### Optional: run it as a local website

If a browser blocks something on `file://` pages, serve the folder instead. Any OS with Python 3:
```
cd study-hub
python3 -m http.server 8765
```
(On Windows use `python` instead of `python3`.) Then open http://localhost:8765.

Note: progress saved on `localhost` is kept separately from progress saved on `file://`.

## Your progress

- Progress (lesson position, card schedule, Gym stats, streak) is saved in the browser on that computer.
- To keep a backup file, use the **💾** button at the right of the top bar (**Set up your progress file**). This needs a Chromium browser.
- Each person's progress stays on their own computer. Nothing is uploaded.

## Textbook readings ("📚 Go deeper")

Lesson steps point to pages in standard textbooks: Boas, Taylor, Goldstein, Griffiths, Kittel and others.

**The books are copyrighted, so they are not in this repository.** In this copy, the reader names the book and the printed page to open in your own copy.

If you own a book's PDF:
1. Put it in `study-hub/library/` with the file name listed in `study-hub/assets/library.js`.
2. Install the page renderer's packages (Python 3):
   ```
   pip install pypdfium2 pillow
   ```
3. Render the page images (Node.js is also needed):
   ```
   python tools/render_pages.py
   ```

## Folder map

| Path | What it is |
|---|---|
| `study-hub/` | The app. Start at `index.html`. |
| `study-hub/assets/` | `app.js` (engine), `cards.js` (flashcards), `gym.js` (problem generators), `lessons.js`, `library.js` (readings), KaTeX for maths. |
| `modules/` | Module maps and working notes. |
| `question-bank/` | Past CSIR questions tagged by topic, with answers checked. |
| `tools/` | Helper scripts. |
