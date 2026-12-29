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
- 10 tracks, 30 lessons with original explanations, example code, animated flow diagrams, practice tasks and quizzes.
- 30-day flexible roadmap, 42 interview questions and a timed self-assessment mock.
- 6 hands-on labs: four Python coding challenges and two interactive simulations.
- 4 portfolio project checklists, official resource links and an application tracker.
- Local progress, notes and application records; JSON export/import for portability. Nothing is submitted to job boards or transmitted from the tracker.

## Browser Python lab
The optional Python worker loads Pyodide 0.27.2 on demand from jsDelivr. It may require an internet connection and the host/browser must permit the CDN; a timeout and stop button are provided. Users can always copy Python code and run it locally. Flask and deployment examples require a local Python environment, as described in the lessons. Do not enter confidential data or tokens into the learning tools.

## Render
Deploy as a **Static Site**, not a web service. Build command: `npm run build`. Publish directory: `dist`. No environment variables or database needed. Hash navigation works on static hosts. Verify the current provider plan limits in the dashboard before provisioning.

## Learning sources and limitations
Curriculum organization reflects the target profile (Python, Flask, API integration, SQLite, scheduled alerts, Git, and remote collaboration). It uses official documentation links and connected FoundRole interview guidance on coding, portfolio, and behavioral readiness. All lesson code, quiz questions and model answers are original practice material, not claims of leaked or company-specific interview questions. The app does not have a live job feed or AI-scored interview. Local browser storage is not cross-device sync: export before clearing data.
