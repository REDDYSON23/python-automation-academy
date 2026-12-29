# Automate Academy

Interactive training for the **Junior Python Automation Developer** role, with an emphasis on India-eligible remote, part-time, internship and freelance work.

## Run locally
Requires Node.js (build/tests) and Python 3 (local server and Python example tests).
```bash
npm test
npm run build
python3 -m http.server 8000 --directory dist
```
Open http://localhost:8000. No dependency installation, account, database, or API key is required. On Windows, use `python` in place of `python3` for the local server.

## Curriculum
- 22 tracks, 66 lessons with original explanations, example code, animated flow diagrams, practice tasks and quizzes.
- 66-day flexible roadmap, 70 interview questions and a timed self-assessment mock.
- 6 hands-on labs: four Python coding challenges and two interactive simulations.
- 60 runnable Python programs: 15 beginner, 15 intermediate, 15 advanced and 15 practical automation challenges. Each has starter code, a hint, a reference solution, a sample output and progress tracking.
- Six skill-map stages: Python, data/office automation, APIs, browser RPA/AI, reliable workflows, and production engineering.
- 9 portfolio project checklists, official resource links and an application tracker.
- Local progress, code drafts, notes and application records; JSON export/import for portability. Nothing is submitted to job boards or transmitted from the tracker.

## Browser Python lab
The optional Python worker loads Pyodide 0.27.2 on demand from jsDelivr. It may require an internet connection and the host/browser must permit the CDN; a timeout and stop button are provided. Users can always copy Python code and run it locally. Flask, pandas, openpyxl, Playwright, asyncio and OS-specific examples require a local Python environment and any listed dependency. The course labels local-only examples. Program output comparisons verify the displayed sample, not hidden-test correctness. Do not enter confidential data or tokens into the learning tools.

## Render
Deploy as a **Static Site**, not a web service. Build command: `npm run build`. Publish directory: `dist`. No environment variables or database needed. Hash navigation works on static hosts. Verify the current provider plan limits in the dashboard before provisioning.

## Learning sources and limitations
Curriculum organization reflects the target profile (Python, Flask, API integration, SQLite, scheduled alerts, Git, and remote collaboration). It uses official documentation links and connected FoundRole interview guidance on coding, portfolio, and behavioral readiness. All lesson code, quiz questions and model answers are original practice material, not claims of leaked or company-specific interview questions. The app does not have a live job feed or AI-scored interview. Local browser storage is not cross-device sync: export before clearing data. Original lesson IDs, roadmap day indexes, and interview indexes are preserved across this update.
