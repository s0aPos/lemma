# Lemma — free, structured upper-level university mathematics

Lemma is a static website (plain HTML, CSS and JavaScript, no build step) that teaches university mathematics from Calculus III upward. It includes:

- Year-long courses: Calculus III & Vector Analysis, Linear Algebra & Differential Equations, and Proofs & Real Analysis
- Semester courses: Abstract Algebra, Probability Theory, Complex Analysis, Number Theory, Topology, Partial Differential Equations and Numerical Analysis
- Lessons with definitions, theorems, worked examples and practice problems with answers (math typeset with KaTeX)
- Accounts, personalized week-by-week study plans, a dashboard, a spaced-review queue and mixed practice
- A neumorphic ("soft UI") design with light and dark modes

## How data is stored
There is no server. Accounts (with salted, PBKDF2-hashed passwords), progress, notes and plans are stored in each visitor's browser `localStorage`. Visitors can export and import a JSON backup from their profile page.

## Editing courses
Each `course-*.js` file calls `LEMMA.addCourse({...})` with course metadata and a `text` block written in a small markup:

- `# Semester`, `## Unit`, `### lesson-id | Lesson title | minutes`
- Lesson body in simple Markdown with `$inline$` and `$$display$$` LaTeX
- `!def Name :: text`, `!thm Name :: text`, `!key :: text`, `!warn :: text` for callout boxes
- `@example`, `@solution`, `@practice` (`? question` / `= answer`), `@read` (`Title | URL`)

Hosted free on GitHub Pages.
