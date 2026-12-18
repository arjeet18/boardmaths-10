# BoardMaths 10

**Free, mobile-friendly, open-source CBSE Class 10 Mathematics practice.**

Practice original chapter-wise multiple-choice questions, request a hint, reveal worked solutions, and track first-try accuracy in your own browser.

## Live site

After GitHub Pages is enabled, visit: https://arjeet18.github.io/boardmaths-10/

## Board Exam Practice Mode

Open `exam.html` for original 1-, 2-, 3- and 5-mark written-answer questions. Choose a category, number of questions and optional time limit. Solve on paper, finish the session, reveal detailed worked solutions and tick mark-by-mark rubric items to self-assess. The report shows earned marks, percentage, time used and question breakdown; the most recent 20 completed sessions are saved in browser localStorage. Time limits are suggested practice targets, not official CBSE exam timings. Handwriting is not automatically checked. This is a small original practice set, not a complete or official exam paper.

## Student Performance Dashboard

The home page displays actual local progress: first-try accuracy, questions attempted, mean and fastest saved solving times, chapter-by-chapter completion and accuracy, and a simple next-topic suggestion based on incorrect or unattempted questions. The dashboard updates after practice answers and stopwatch saves and can be refreshed manually. Empty statistics show a dash rather than invented data. With only 15 starter questions, chapter-level conclusions are preliminary.

## Board Exam Speed Tracker

The practice page has an optional per-question stopwatch for students solving in their physical notebooks. Choose a target (or none), start, stop and save, then mark whether your answer was correct. It shows the last time, fastest saved time and number of attempts for that question. Results stay in browser localStorage; changing questions stops an unfinished clock without saving it. This is a practice tool, not an official board-exam timing benchmark. The timer measures elapsed wall time while running, including time spent away from the tab.

## Virtual Maths Notebook

Choose **Open full notebook solution** under any question to open a dedicated notebook page with ruled-paper styling, progressive worked steps, a teacher explanation panel, and a finger/stylus/mouse scratchpad. Students can print the completed typed solution (or save as PDF through their browser) and export their handwritten drawing as a PNG. The scratchpad is temporary and does not automatically recognise or grade handwriting. Each of the 15 starter questions now has a dedicated method, expanded exam-style steps, per-step teacher guidance and a common-mistake warning. Worked steps are curated per question; the teacher panel provides step guidance, not live AI tutoring.

## Current features
- 15 original starter questions across 13 Class 10 Maths chapters
- Chapter and difficulty filters
- Hints and step-by-step explanations
- First-try accuracy and attempt count, saved locally
- Responsive layout and keyboard-focus indicators
- Automated structural tests for the question bank

**Important:** This is an early practice tool, **not** an official CBSE product, complete question bank, or reproduction of board examination papers. Confirm current syllabus and assessment patterns from official CBSE/NCERT sources.

## Run locally

Open `index.html` using a local web server (ES modules may not load correctly from `file://`). For example:

```sh
python -m http.server 8000
```

Then open http://localhost:8000/.

## Tests

Node.js 18+:

```sh
npm test
npm run check
```

These automated tests check question structure and JavaScript syntax. They do not replace manual browser testing or independent review of every mathematical answer.

## Deploy to GitHub Pages

Repository **Settings → Pages → Build and deployment → Deploy from a branch → main → /(root) → Save**.

## Privacy

Progress is stored in your browser's localStorage. There is no account, analytics, advertising, or backend. Clearing site data removes saved progress.

## Contribute

See [CONTRIBUTING.md](CONTRIBUTING.md). MIT licensed.
