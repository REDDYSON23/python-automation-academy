'use strict';
// Original instructional examples and practice questions. No private resume content is shipped.
const L = (title, goal, theory, points, code, output, flow, task, q, options, correct, why) => ({title,goal,theory,points,code,output,flow,task,quiz:{q,options,correct,why}});
const M = (id,title,icon,color,level,description,source,lessons) => ({id,title,icon,color,level,description,source,lessons});
const MODULES = [
M('python','Python foundations','Py','#61e6c1','Foundation','Write clear scripts using variables, control flow, collections and reusable functions.','https://docs.python.org/3/tutorial/',[
L('Variables, types and input','Read, convert and validate a value before acting.',
'Python binds names to objects. A string such as "42" is not the integer 42; convert incoming values at the system boundary. A type error signals incompatible operations, while a value error means a value cannot be interpreted. Automation scripts often receive text from files, forms or APIs, so validate before computing. Use descriptive names, not one-letter abbreviations.',
['str, int, float and bool are distinct types. Use int() only after validation.','f-strings insert values into readable logs.','Avoid bool("False"): any nonempty string is truthy.'],
`raw = "42"
try:
    quantity = int(raw)
    if quantity < 0:
        raise ValueError("negative quantity")
    print(f"Valid quantity: {quantity}")
except ValueError as exc:
    print(f"Invalid input: {exc}")`,'Valid quantity: 42',['Text input','Convert','Validate','Use value'],'Change raw to "oops" and then "-3". Predict each result; add an upper limit.', 'What happens when int("abc") runs?', ['Returns 0','Raises ValueError','Returns a string','Raises KeyError'],1,'The input is a string but cannot be parsed as an integer.'),
L('Control flow and collections','Process records and group them by status.',
'Lists preserve order and can contain duplicates. Dictionaries associate keys with values. Sets deduplicate and support efficient membership checks. Loops let a script handle every item; conditions decide what to do with each. A list comprehension is useful for a simple transformation but avoid burying complex business logic inside one.',
['Use dict.get(key, default) for optional fields.','Use enumerate when both position and record matter.','Set membership is generally fast, but sets are unordered for presentation.'],
`jobs = [{"id": 1, "status": "open"},
        {"id": 2, "status": "closed"},
        {"id": 3, "status": "open"}]
open_ids = [job["id"] for job in jobs
            if job["status"] == "open"]
print(open_ids)
print(len(set(open_ids)))`,'[1, 3]\n2',['Records','Filter','Collect','Count'],'Add a fourth open job with a duplicate ID and count unique IDs.', 'Which structure is best for unique membership?', ['list','float','set','str'],2,'A set stores unique hashable elements and supports efficient membership.'),
L('Functions, errors and modules','Separate business rules from input/output.',
'Functions are contracts: they take data, return results, and should clearly handle failure. A pure function does not write to files or depend on hidden mutable state, making it easy to test. Keep side effects at the edges. Use specific exception types; catching all exceptions silently can hide broken automations.',
['Use return values instead of only printing.','Default mutable objects should not be shared across calls.','Use if __name__ == "__main__" to keep imports side-effect-free.'],
`def total(prices):
    if any(p < 0 for p in prices):
        raise ValueError("negative price")
    return sum(prices)

def main():
    print(total([12, 15, 8]))

if __name__ == "__main__":
    main()`,'35',['Inputs','Function','Validate','Return'],'Write a discount function and test valid and invalid values.', 'Why separate total() from main()?', ['Avoid functions','Enable testing and reuse','Make code slower','Hide the return value'],1,'Separating pure computation from orchestration makes testing and reuse easier.')
]),
M('data','Files & data processing','CSV','#80bcff','Foundation','Read CSV/JSON, normalize messy data and generate useful reports.','https://docs.python.org/3/library/csv.html',[
L('CSV and JSON workflows','Load structured data and write a clean report.',
'CSV represents rows as text, while JSON preserves nested objects, arrays and typed numbers or booleans. Treat file formats as input contracts: check headers, types and missing values. Use with blocks so file handles close on exceptions. In real projects, select encoding explicitly and open CSV files with newline="".',
['csv.DictReader maps headers to values.','json.loads parses JSON text; json.dumps serializes objects.','Keep raw source data separate from cleaned output.'],
`import csv, io, json
raw = "name,amount\\nA,120\\nB,80"
rows = list(csv.DictReader(io.StringIO(raw)))
report = {"count": len(rows),
          "total": sum(int(r["amount"]) for r in rows)}
print(json.dumps(report))`,'{"count": 2, "total": 200}',['Read CSV','Parse rows','Aggregate','JSON report'],'Add a row with a missing amount; handle it explicitly instead of crashing.', 'Why open CSV files with newline=""?', ['To prevent newline-handling problems','To encrypt rows','To sort rows','To convert numbers'],0,'The csv module handles newlines itself; the option prevents conflicting translation.'),
L('Cleaning and validation','Normalize IDs, reject invalid records and deduplicate.',
'External inputs are inconsistent. Trim whitespace, normalize case only where case is insignificant, and distinguish missing values from legitimate zeros. Deduplicate by a stable identity, not by every field. Track rejected input separately with a reason, so data is auditable and errors can be corrected.',
['Normalize before deduplicating.','Validate required fields and expected ranges.','Never silently drop bad records in a production pipeline.'],
`raw = [" A12 ", "B42", "a12", "", "C08"]
seen, clean, rejected = set(), [], []
for value in raw:
    key = value.strip().upper()
    if not key:
        rejected.append("empty ID")
    elif key not in seen:
        seen.add(key)
        clean.append(key)
print(clean, rejected)`,"['A12', 'B42', 'C08'] ['empty ID']",['Raw records','Normalize','Deduplicate','Audit'],'Add validation for an ID of one letter and two digits.', 'What is a safe deduplication key?', ['Current timestamp','Row index','Stable business ID','Random number'],2,'A stable identifier lets repeated records be recognized across runs.'),
L('Paths, files and safe writes','Build portable file automations.',
'Pathlib abstracts path separators and supports joining and searching paths. Write reports into a dedicated output directory rather than overwriting data. To avoid partial results, write a temporary file in the same directory and replace the destination after successful generation. Handle permissions and missing paths explicitly.',
['Path("reports") / "daily.txt" works across platforms.','Use mkdir(parents=True, exist_ok=True) for output folders.','Check destinations; never delete or overwrite source files unexpectedly.'],
`from pathlib import Path
from tempfile import TemporaryDirectory
with TemporaryDirectory() as folder:
    path = Path(folder) / "report.txt"
    tmp = path.with_suffix(".tmp")
    tmp.write_text("Rows: 3", encoding="utf-8")
    tmp.replace(path)
    print(path.read_text(encoding="utf-8"))`,'Rows: 3',['Build path','Write temp','Replace','Read result'],'Create a local script that creates dated reports without overwriting originals.', 'What does pathlib improve?', ['Network latency','Portability of file paths','Database locking','JSON security'],1,'Path objects support portable path operations.')
]),
M('api','HTTP & REST APIs','API','#a6a7ff','Core','Understand endpoints, methods, JSON, authentication, rate limits and retries.','https://developer.mozilla.org/en-US/docs/Web/HTTP',[
L('HTTP request and response','Understand how a client exchanges data with a service.',
'HTTP is a request-response protocol. A request contains a method, URL, headers and sometimes a body; a response contains a status code, headers and body. GET reads data, POST commonly creates a resource, PUT replaces, PATCH updates part, and DELETE removes. The API defines exact semantics. Check status before trusting the response body.',
['2xx success; 4xx client issue; 5xx server issue.','A JSON content type describes the body format, not authorization.','Always set a network timeout in automation.'],
`response = {"status": 200,
            "body": {"price": 125, "currency": "INR"}}
if 200 <= response["status"] < 300:
    print(response["body"]["price"])
else:
    print("Request failed")`,'125',['Client','GET /price','API','200 JSON'],'Use the same logic with status 404 and missing body. Local example: requests.get(url, timeout=10).', 'What does HTTP 404 mean?', ['Success','Too many requests','Resource not found','Server timeout'],2,'404 means the server did not find the requested resource.'),
L('Authentication and API secrets','Keep credentials outside the code and protect requests.',
'An API key identifies or authorizes a caller depending on the API. A bearer token is a credential presented in an Authorization header; anyone holding it may use its privileges. Load secrets from environment variables, apply least privilege, and rotate compromised tokens. Never commit secret values or expose them in browser client code or logs.',
['Use HTTPS and validate certificates.','401 usually means missing/invalid authentication; 403 usually means insufficient permission.','Use environment variables or a secrets manager, not source files.'],
`import os
token = os.getenv("DEMO_API_TOKEN")
headers = {"Accept": "application/json"}
if token:
    headers["Authorization"] = f"Bearer {token}"
print("Configured:", bool(token))
# Never print headers containing credentials`,'Configured: False (unless DEMO_API_TOKEN is set)',['Environment','Auth header','HTTPS','API'],'Set a dummy environment variable locally and verify only the boolean is printed.', 'Where should a production API token be stored?', ['Public Git repository','Source code','Environment or secret store','HTML comment'],2,'A secret store or protected environment avoids exposing credentials in source.'),
L('Timeouts, retries and rate limits','Recover from transient failures without duplicating work.',
'Networks fail. A timeout prevents a task from hanging. Retry transient errors with exponential backoff and jitter, respect Retry-After on HTTP 429, and cap retry attempts. Do not automatically retry all POST requests: if the first succeeded but its response was lost, you may create duplicates. Use an idempotency key when the API supports it.',
['Retry network errors and appropriate 5xx/429 responses; not permanent 400s.','Backoff spreads load across time.','A request ID or idempotency key supports tracing and safe duplicate prevention.'],
`statuses = iter([503, 429, 200])
for attempt in range(3):
    status = next(statuses)
    print("Attempt", attempt + 1, status)
    if status == 200:
        break
    if status not in (429, 503):
        break
    print("Backoff:", 2 ** attempt, "s")`,'Attempt 1 503\nBackoff: 1 s\nAttempt 2 429\nBackoff: 2 s\nAttempt 3 200',['Request','Transient error','Backoff','Retry / stop'],'Modify the status sequence and make 400 stop immediately. In production use time.sleep and jitter.', 'What should a client do upon receiving 429?', ['Retry rapidly forever','Respect retry guidance and back off','Delete records','Ignore the status'],1,'429 indicates rate limiting; honor Retry-After if present and cap retries.')
]),
M('flask','Flask backend & webhooks','{ }','#ffca80','Core','Build API routes, validate inputs, handle webhooks and design responses.','https://flask.palletsprojects.com/en/stable/',[
L('Routes and JSON responses','Create a minimal Flask application with a health route.',
'Flask maps HTTP paths and methods to Python functions. A route handler receives input, calls application logic and returns an HTTP response. Keep handlers thin and move domain rules into services. In local development use Flask’s built-in server; use a production WSGI server on a deployed backend.',
['Use @app.get and @app.post to constrain method.','jsonify serializes data with the JSON content type.','Return useful HTTP status codes and consistent error payloads.'],
`from flask import Flask, jsonify
app = Flask(__name__)

@app.get("/health")
def health():
    return jsonify({"status": "ok"}), 200

if __name__ == "__main__":
    app.run(port=5000)`,'GET /health → {"status":"ok"} (HTTP 200)',['HTTP request','Route','Handler','JSON response'],'Run locally: pip install flask; python app.py; visit http://127.0.0.1:5000/health. Add /version.', 'What is a Flask route?', ['A database','URL and method mapped to a handler','A background thread','A Python list'],1,'A route associates HTTP request paths and methods with a function.'),
L('Input validation and CRUD','Expose safe creation and listing endpoints.',
'CRUD stands for create, read, update and delete. Validate request schema, authorization and resource ownership before writing. Never trust input because it appears to be valid JSON. Use 201 for successfully created resources, 400 for malformed input and 404 for missing resources; use a database transaction when multiple changes must succeed together.',
['Check that required fields exist and have the expected type.','Use parameterized database queries, not string concatenation.','Do not use an in-memory list as durable production storage.'],
`from flask import Flask, request, jsonify
app = Flask(__name__)
tasks = []
@app.post("/tasks")
def create():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify(error="Expected object"), 400
    name = data.get("name")
    if not isinstance(name, str) or not name.strip():
        return jsonify(error="Name required"), 400
    task = {"id": len(tasks) + 1, "name": name.strip()}
    tasks.append(task)
    return jsonify(task), 201`,'POST /tasks with {"name":"Report"} → 201', ['Receive JSON','Validate','Create','201 response'],'Add GET /tasks, then replace the list with a database. Test malformed JSON and missing name.', 'Status for a successfully created resource?', ['201','404','500','301'],0,'201 Created indicates successful creation.'),
L('Webhooks and idempotency','Process incoming events reliably.',
'A webhook is a callback sent by another service when an event happens, rather than a client polling. Verify the sender signature using the provider’s documented scheme and compare digests safely. Persist an event ID with a unique constraint before applying side effects. Acknowledge quickly; do slow tasks in a worker when appropriate. Do not log full sensitive payloads.',
['Webhook events may be duplicated or delivered out of order.','Verify signatures against the original raw body and timestamp if required.','Use a transactional event record and retryable processing state.'],
`processed = set()
def handle(event):
    key = event["id"]
    if key in processed:
        return "duplicate"
    processed.add(key)
    return "processed"
event = {"id": "evt_001"}
print(handle(event))
print(handle(event))`,'processed\nduplicate',['Provider event','Verify','Deduplicate','Process'],'Add a persistent unique event ID using SQLite. This demo omits signature checks and durability.', 'Why store webhook event IDs?', ['To reduce headers','To avoid duplicate side effects','To bypass auth','To make GET secure'],1,'Providers can resend events; persistent IDs enable idempotent handling.')
]),
M('database','SQL & SQLite','DB','#63d8f1','Core','Persist records, query with SQL, model relationships and protect transactions.','https://docs.python.org/3/library/sqlite3.html',[
L('SQL basics and parameterization','Store task status and retrieve specific records.',
'Relational databases store rows in tables with a defined schema. A primary key identifies a row, and a foreign key associates rows across tables. Use SQL placeholders rather than interpolating user inputs. Parameterization separates query structure from data, reducing injection risk.',
['SELECT reads, INSERT adds, UPDATE changes and DELETE removes.','WHERE filters before grouping; ORDER BY sets result order.','Commit writes; close connections when done.'],
`import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE tasks (id INTEGER PRIMARY KEY, status TEXT)")
db.executemany("INSERT INTO tasks(status) VALUES (?)",
               [("open",), ("done",), ("open",)])
print(db.execute("SELECT id FROM tasks WHERE status = ?", ("open",)).fetchall())
db.close()`,'[(1,), (3,)]',['Input','SQL placeholders','Database','Filtered rows'],'Add a title field and query for a title safely.', 'Why use SQL placeholders?', ['To remove rows','To separate SQL and untrusted values','To encrypt every field','To skip validation'],1,'Bound parameters prevent user input from becoming SQL syntax.'),
L('Joins, aggregation and indexes','Build reports across related tables.',
'JOIN combines rows according to a relationship. INNER JOIN returns matching rows; LEFT JOIN preserves all rows from the left table even when there is no match. GROUP BY aggregates records; HAVING filters groups. Indexes improve some reads but cost storage and write work. Choose indexes based on actual query patterns.',
['Use COUNT(column) when counting matches after a LEFT JOIN.','Index columns used often for lookup or joins when justified.','Inspect query plans rather than assuming an index helps.'],
`import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE team(id INT, name TEXT);
CREATE TABLE task(team_id INT);
INSERT INTO team VALUES (1,'Alpha'),(2,'Beta');
INSERT INTO task VALUES (1),(1);
""")
sql = "SELECT name, COUNT(task.team_id) FROM team LEFT JOIN task ON team.id=task.team_id GROUP BY team.id, name ORDER BY team.id"
print(db.execute(sql).fetchall())
db.close()`,"[('Alpha', 2), ('Beta', 0)]",['Teams','LEFT JOIN','GROUP BY','Report'],'Try INNER JOIN and explain why Beta disappears.', 'Which join preserves teams with no tasks?', ['INNER JOIN','LEFT JOIN from team','CROSS JOIN','No join'],1,'LEFT JOIN preserves unmatched rows from the left side.'),
L('Transactions and durable state','Avoid inconsistent partial updates.',
'A transaction groups changes into one unit of work. ACID describes atomicity, consistency, isolation and durability. If part of an operation fails, roll back to avoid a partial change. Use unique constraints to enforce identity at the database level, not just in application code.',
['Commit only when all required changes succeed.','Rollback on errors.','Keep transactions short and use constraints to guard invariants.'],
`import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE events (id TEXT UNIQUE)")
try:
    with db:
        db.execute("INSERT INTO events VALUES (?)", ("e1",))
        db.execute("INSERT INTO events VALUES (?)", ("e1",))
except sqlite3.IntegrityError:
    print("Rolled back")
print(db.execute("SELECT COUNT(*) FROM events").fetchone()[0])
db.close()`,'Rolled back\n0',['Begin','Write','Constraint fails','Rollback'],'Replace the second ID with e2 and verify both rows commit.', 'Which property means all-or-nothing?', ['Isolation','Atomicity','Durability','Indexing'],1,'Atomicity means a transaction either completes as a unit or is rolled back.')
]),
M('workflow','Workflow automation','↻','#f8afc1','Core','Schedule jobs, connect triggers and actions, log runs and avoid duplicates.','https://docs.python.org/3/howto/logging.html',[
L('Trigger, condition and action','Think in reliable automation stages.',
'An automation begins with a trigger such as an HTTP event or schedule. It validates input, evaluates business conditions and performs one or more actions. Design the happy path and the failure path together. Be explicit about what happens when no records match, when data is missing, or when external services are down.',
['Give every run a correlation ID and a defined input/output.','Validate before triggering side effects.','Document manual intervention and the retry policy.'],
`def workflow(event):
    if event.get("kind") != "order":
        return "ignored"
    if event.get("amount", 0) >= 100:
        return "send alert"
    return "record only"
print(workflow({"kind":"order","amount":150}))
print(workflow({"kind":"order","amount":20}))`,'send alert\nrecord only',['Trigger','Validate','Condition','Action'],'Add a missing-field error branch and a dry-run mode.', 'What comes before an action?', ['Delete logs','Input validation and conditions','Always retry','Publish secrets'],1,'Check the input and rules before causing side effects.'),
L('Scheduling and time zones','Plan periodic jobs with clear timing and overlap behavior.',
'Scheduled automation runs at defined times. A cron expression has minute, hour, day-of-month, month and day-of-week fields; check the scheduler’s timezone. Store timestamps unambiguously (usually UTC), then convert for display. A lock or queue policy prevents two runs from writing duplicate results if the previous run overruns.',
['Use timezone-aware datetimes.','Specify whether to skip, queue or safely overlap runs.','Handle missed runs and retries separately from the schedule.'],
`from datetime import datetime, timezone
from zoneinfo import ZoneInfo
utc = datetime(2026, 1, 1, 4, 0, tzinfo=timezone.utc)
india = utc.astimezone(ZoneInfo("Asia/Kolkata"))
print(india.strftime("%H:%M %Z"))`,'09:30 IST',['Scheduler','UTC time','Run lock','Job'],'Explain 0 4 * * * in UTC and its local time in India. Schedule a local report with a task runner.', 'Why use a run lock?', ['To make JSON nested','To avoid unsafe overlapping runs','To skip all jobs','To speed up DNS'],1,'A lock can prevent duplicate or conflicting concurrent executions.'),
L('Logging, monitoring and alerting','Make a workflow observable and supportable remotely.',
'Logs tell you what happened, metrics summarize behavior, and alerts tell you when action is required. Include timestamps, run IDs, step names and error categories; avoid secrets and unnecessary personal information. Log unexpected exceptions with context. Set alert thresholds that distinguish a transient retry from a persistent failure.',
['Use INFO for meaningful run milestones, WARNING for recoverable issues and ERROR for failures.','Track success rate, duration and retries.','A runbook states how to investigate and safely replay a failed job.'],
`import logging
logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")
log = logging.getLogger("reports")
run_id = "run-001"
log.info("run=%s step=fetch status=started", run_id)
log.info("run=%s step=save rows=%s", run_id, 12)`,'INFO run=run-001 step=fetch status=started\nINFO run=run-001 step=save rows=12',['Run ID','Structured logs','Metrics','Alert'],'Add a failure path and a runbook explaining which logs to check first.', 'What should not appear in logs?', ['Error category','Run ID','API tokens','Row count'],2,'Credentials are sensitive and must not be logged.')
]),
M('quality','Testing, debugging & security','✓','#9ee290','Core','Write repeatable tests, reproduce defects, protect inputs and verify failures.','https://docs.python.org/3/library/unittest.html',[
L('Unit and integration tests','Verify behavior rather than only successful execution.',
'Unit tests isolate a small function; integration tests check components working together (for example, a route and database). Arrange input, act by calling the function, assert the expected result. Include empty, invalid and boundary cases. Mock external APIs so routine tests are deterministic, fast and do not incur costs.',
['Prefer meaningful assertions over merely checking that code ran.','Test errors and retries, not only the happy path.','Use fake services instead of live credentials in tests.'],
`import unittest
def normalize(text):
    return text.strip().lower()
class Tests(unittest.TestCase):
    def test_trim(self):
        self.assertEqual(normalize(" A "), "a")
    def test_empty(self):
        self.assertEqual(normalize(" "), "")
unittest.main(argv=["demo"], exit=False)`,'2 tests run, OK',['Arrange','Act','Assert','Pass/fail'],'Add a test for uppercase input and decide what to do with None.', 'What does an integration test check?', ['Only syntax','Multiple components interacting','Only documentation','Only CSS'],1,'Integration tests exercise boundaries between components.'),
L('Debug systematically','Reproduce a failure and narrow it to the actual cause.',
'Start with the observed failure, expected behavior, minimal reproduction and environment. Read the last line of a traceback for the exception, then trace upward to your own code. Use logging, assertions or a debugger to examine inputs and intermediate state. Make a small fix, add a regression test, and document the cause.',
['Reproduce before changing multiple things.','Distinguish a symptom from root cause.','A regression test should fail before the fix and pass afterward.'],
`def get_amount(row):
    raw = row.get("amount")
    if raw is None:
        return None
    return int(raw)
for row in [{"amount": "5"}, {}, {"amount": "0"}]:
    print(get_amount(row))`,'5\nNone\n0',['Reproduce','Inspect','Fix','Regression test'],'Try {"amount":"abc"}; handle it with a specific rejection reason.', 'Why add a regression test?', ['To ensure the defect stays fixed','To hide logs','To make all tests slower','To replace input validation'],0,'It makes the original defect reproducible and guards against its return.'),
L('Secure automation checklist','Reduce common security risks before deployment.',
'Secure systems limit access to only what each caller needs. Validate inputs and enforce permissions on the server. Store password hashes using a suitable password-hashing algorithm and established libraries; never store plaintext passwords. Pin and review dependencies, rotate exposed credentials and restrict outbound requests if processing untrusted URLs.',
['Authentication identifies the user; authorization determines allowed actions.','Avoid hardcoded keys, SQL injection and unrestricted file paths.','Treat external API data and LLM outputs as untrusted.'],
`def can_edit(user, resource):
    return (user["role"] == "admin" or
            user["id"] == resource["owner_id"])
print(can_edit({"id": 5, "role": "member"},
               {"owner_id": 7}))`,'False',['Authenticate','Authorize','Validate','Action'],'Add tests for resource owner, admin and unrelated user. Real roles must be assigned server-side.', 'Authentication vs authorization?', ['They are identical','Identity vs permission','Encryption vs hashing','GET vs POST'],1,'Authentication proves identity; authorization checks permitted access.')
]),
M('git','Git, deployment & Linux','git','#f4ae73','Core','Work in Git branches, review changes, configure deployment and use shell tools.','https://git-scm.com/book/en/v2',[
L('Git workflow for remote teams','Make small commits and collaborate through pull requests.',
'Git records snapshots with commit hashes. Branches let teammates work independently; a pull request invites review and CI checks before merging. Fetch retrieves remote history; pull integrates it into your current branch. Keep commits focused and descriptive. Never force-push shared history unless your team intentionally coordinates it.',
['git status shows working tree state; git diff compares changes.','Branch from updated main and open a PR with test evidence.','Use .gitignore for .env, venv, cache and local data.'],
`# Run these commands in a local Git repo:
# git switch -c feature/report
# git status
# git add report.py
# git commit -m "Add daily report generator"
# git push -u origin feature/report`,'A reviewable branch with a focused commit',['Branch','Edit','Commit','PR / review'],'Create a repository locally, add README and a test, and open a PR from a feature branch.', 'What is the purpose of a pull request?', ['Store passwords','Review and integrate changes','Restart the OS','Encrypt commits'],1,'PRs enable review, collaboration and automated verification.'),
L('Linux, environment and processes','Run scripts with reproducible dependencies.',
'Shell commands operate on files and processes. A virtual environment isolates Python dependencies, making installation reproducible. Environment variables configure code without changing it. A process runs a program; exit code 0 conventionally indicates success and nonzero indicates failure.',
['Understand pwd, ls, cd, mkdir, cat, grep and pipes.','python -m venv .venv isolates project packages.','Use python -m pip and record dependencies; do not commit the venv.'],
`# Windows PowerShell:
# python -m venv .venv
# .venv\\Scripts\\Activate.ps1
# python -m pip install flask
# python -m pip freeze > requirements.txt
# Linux/macOS activate: source .venv/bin/activate`,'An isolated environment and requirements.txt',['Shell','Virtual env','Install','Run script'],'Create a venv and run python --version. Recreate it using requirements.txt.', 'Why use a virtual environment?', ['To hide bugs','To isolate dependency versions','To replace Git','To enable HTTP automatically'],1,'Virtual environments reduce dependency conflicts between projects.'),
L('Deploy and verify an application','Ship a working service with health checks and logs.',
'Deployment takes committed code, installs dependencies and starts or publishes the application. A static frontend has no server-side Python runtime; a Flask API requires a server process such as Gunicorn. Configure production environment variables on the host, bind to its assigned PORT, and check a health route. Verify a specific deployed commit rather than only a successful build.',
['Build command installs dependencies; start command starts the service.','Never put production API tokens in frontend JavaScript.','Check logs, HTTP response, smoke tests and rollback procedure.'],
`# Typical Render Flask example (run locally):
# requirements.txt includes flask and gunicorn
# Start command: gunicorn --bind 0.0.0.0:$PORT app:app
# GET /health -> 200
# Set secrets in the host environment, not in Git.`,'A verified live API endpoint',['Commit','Build','Start','Health check'],'Write deployment steps and a smoke test for the Flask health route.', 'What should be verified after a deploy?', ['Build message only','Live endpoint behavior and logs','Repository name only','Number of images'],1,'A successful build does not prove the workload is serving correctly.')
]),
M('ai','AI & no-code automation','AI','#d5a4ff','Applied','Compose structured prompts, validate outputs and build safe no-code integrations.','https://platform.openai.com/docs/overview',[
L('Prompt design and structured output','Plan a reliable extraction task instead of open-ended prompting.',
'A good automation prompt identifies task, input schema, output contract and error handling. Supply examples showing edge cases without leaking sensitive data. Structured output still needs validation; a model may fabricate facts or follow malicious instructions in input. Use deterministic checks and human review before consequential actions.',
['Separate instructions from untrusted data.','Specify exact fields and allowed labels.','Test representative samples and measure extraction accuracy.'],
`import json
raw = '{"category":"billing","priority":"low"}'
result = json.loads(raw)
allowed = {"billing", "technical", "other"}
if result.get("category") not in allowed:
    raise ValueError("Invalid category")
print(result["category"])`,'billing',['Input text','Prompt','JSON output','Validate'],'Write a prompt for classifying support messages, then test a malformed response.', 'Should LLM output be trusted automatically?', ['Yes, if it is JSON','No, validate before acting','Yes, if short','Only if it uses Unicode'],1,'Models can return invalid or incorrect data; validation and review are crucial.'),
L('No-code workflows and integration','Understand Make/n8n-style automation without a paid account.',
'Visual automation tools connect triggers (webhook, schedule or app event) to action nodes. Mapping transforms fields between steps; filters route data; routers branch into workflows. Design the same controls as code: retries, secrets, safe handling of duplicate events, and error paths. Some providers charge per operation, so check plan limits before running production flows.',
['Use a webhook trigger, parse data, filter then send an action.','Keep credentials in connection settings.','Use test payloads, dry runs and explicit error handlers.'],
`event = {"email":"demo@example.com","approved":True}
steps = ["webhook", "validate"]
if event["approved"]:
    steps.append("queue notification")
else:
    steps.append("manual review")
print(" -> ".join(steps))`,'webhook -> validate -> queue notification',['Webhook','Map fields','Filter','Action'],'Sketch a visual workflow for daily report delivery; include error and duplicate paths.', 'What is a router used for?', ['Encrypting passwords',' branching by conditions','Compiling Python','Replacing HTTP'],1,'A router routes events down different logical branches.'),
L('Human review and evaluation','Measure accuracy and control side effects.',
'Before deploying an AI workflow, create a small evaluation set with expected outcomes and edge cases. Measure correct results and investigate failures. Keep a review queue for uncertain or high-impact results. Record model configuration and prompt versions; avoid sending personal or confidential data unless the integration is authorized.',
['Use test sets that are separate from examples in the prompt.','Use deterministic validation and escalation for ambiguity.','Track quality, latency and per-run cost if using a paid model.'],
`expected = ["billing","technical","other","billing"]
predicted = ["billing","other","other","billing"]
correct = sum(a == b for a,b in zip(expected,predicted))
print(f"Accuracy: {correct / len(expected):.0%}")`,'Accuracy: 75%',['Test cases','Predict','Compare','Review errors'],'Add a confusion count for billing vs technical and propose a review threshold.', 'Why keep a human review queue?', ['To avoid every test','To catch uncertainty or high-impact errors','To store API keys','To guarantee perfect accuracy'],1,'Human review reduces risk when automated decisions are uncertain or consequential.')
]),
M('remote','Remote engineering & interviews','↗','#ffe098','Career','Practice asynchronous communication, technical explanations and portfolio narratives.','https://www.foundrole.com/',[
L('Async teamwork and scoping','Communicate progress clearly without constant meetings.',
'Flexible remote work is not the same as no deadlines. Clarify hours overlap, response expectations, acceptance criteria and deliverables before starting. Post concise updates with completed work, current work, blockers and next steps. When blocked, include what you tried and a specific question. Do not promise availability or skills you cannot deliver.',
['Write a task scope with acceptance criteria and an estimate.','Use a reproducible bug report, screenshots without secrets, and logs.','Share work in small reviewable chunks; confirm handoff.'],
`update = {
    "done": "Validated CSV import",
    "next": "Add duplicate protection",
    "blocker": "Need sample of invalid rows",
}
for key, value in update.items():
    print(f"{key}: {value}")`,'done: Validated CSV import\nnext: Add duplicate protection\nblocker: Need sample of invalid rows',['Clarify scope','Execute','Async update','Review'],'Draft a status update for a bot deployment that failed due to a timeout.', 'What makes a good blocker report?', ['Just "not working"','Context, what was tried and specific help needed','No evidence','Blame teammates'],1,'A concrete question and reproducible details help remote teams unblock quickly.'),
L('Portfolio storytelling and live coding','Explain your project decisions and demonstrate practical reasoning.',
'Prepare a portfolio story around problem, design decision and result. Be honest about your contribution, limitations and how you verified it. During live coding, clarify inputs and expected behavior, outline a plan, code a small correct solution, test it and describe tradeoffs. If stuck, state what you know and try the simplest case.',
['Explain architecture, one tradeoff, one failure and the test that protects it.','Bring one automation script and one API project with READMEs.','Do not claim metrics or individual contributions you did not measure.'],
`def unique_in_order(items):
    seen, result = set(), []
    for item in items:
        if item not in seen:
            seen.add(item)
            result.append(item)
    return result
print(unique_in_order(["a","b","a"]))`,"['a', 'b']",['Clarify','Plan','Implement','Test'], 'Explain time complexity, empty input, and how to use stable IDs rather than raw objects.', 'What should you do before writing code in an interview?', ['Guess requirements','Clarify inputs, outputs and examples','Ignore edge cases','Use AI without permission'],1,'Clarifying the contract prevents solving the wrong problem.'),
L('Remote job readiness and evaluation','Apply to compatible roles using evidence, not promises.',
'Search for junior Python automation developer, API integration developer, workflow automation intern and automation associate. Check whether a remote role accepts candidates in India and whether its working hours meet your needs. Build a tailored cover note with relevant project evidence and ask about the onboarding process, time overlap and contract expectations. Avoid fees or requests for secrets during hiring.',
['Confirm country eligibility, expected hours, employment type and compensation terms.','Prepare a concise introduction and a short project demo.','Track applications, follow-ups and interview feedback; rescope learning from gaps.'],
`posting = {"remote": True, "india_eligible": True,
           "flexible": True, "type":"intern"}
compatible = all(posting[k] for k in
                 ("remote","india_eligible","flexible"))
print("Review posting" if compatible else "Check constraints")`,'Review posting',['Find role','Check eligibility','Match portfolio','Apply / follow up'],'Make a checklist for every application and write a truthful 60-second introduction.', 'Does remote always mean work from anywhere?', ['Yes','No; country and time-zone constraints may apply','Only for internships','Only for Python'],1,'Remote eligibility and required hours differ by employer.')
])
];
const INTERVIEWS = [
['Python','What is the difference between a list, tuple and set?','List: ordered and mutable, allows duplicates. Tuple: ordered and immutable, useful for fixed values. Set: unique hashable values with efficient membership. Choose based on whether order, mutability and duplicates matter.','Give a practical example for each.'],
['Python','What is the difference between == and is?','== compares values using equality semantics. is checks object identity. Use is None for the singleton None; do not use is for comparing numeric or string values.','Explain why two distinct lists can be equal but not identical.'],
['Python','Why are mutable default arguments risky?','A default object is evaluated when the function is defined, not per call. Reusing a default list may leak state across calls. Use None as the default and initialize a new list inside.','Write a corrected function.'],
['Python','Explain a generator and why it helps automation.','A generator yields one value at a time and preserves its execution state. It can process large files without constructing a full list, reducing memory use. It is lazy and may be exhausted after iteration.','Describe yield versus return.'],
['Python','What is the difference between an exception and a syntax error?','A syntax error indicates code cannot be parsed. An exception occurs during execution. Catch specific exceptions when you can handle them and use finally or context managers for cleanup.','Show a ValueError handling case.'],
['Python','Explain OOP in a workflow automation app.','A class groups behavior and state, e.g. a ReportClient with configuration and fetch methods. Encapsulation exposes a clear interface; composition combines services. Avoid classes when a simple pure function is clearer.','Explain dependency injection for an API client.'],
['Python','What does a context manager do?','A context manager manages setup and cleanup around a with block, including exceptions. For example opening a file with with ensures it closes.','Give a database or file example.'],
['API & Flask','What is a REST API?','A resource-oriented interface over HTTP where URLs identify resources and methods express operations. APIs typically return structured representations such as JSON. REST does not require every interface to conform perfectly; follow its contract.','Design GET and POST endpoints for tasks.'],
['API & Flask','GET vs POST vs PUT vs PATCH?','GET retrieves, POST commonly creates or executes non-idempotent actions, PUT replaces a resource and PATCH partially updates it. PUT is normally idempotent, POST generally is not.','Explain how retry behavior can differ.'],
['API & Flask','What are 401, 403, 429 and 503?','401: authentication missing or invalid. 403: request understood but forbidden. 429: rate limit. 503: service temporarily unavailable. Handle them differently; 429/503 may merit bounded backoff.','Explain how Retry-After is used.'],
['API & Flask','What is a webhook vs polling?','A webhook sends an event to a registered endpoint; polling periodically asks a service for state. Webhooks reduce unnecessary calls but require signature verification, duplicate handling and reliability. Polling is simple when callbacks are unavailable.','How do you handle a duplicated event?'],
['API & Flask','How would you structure a Flask service?','Routes parse and validate HTTP input, call a service layer containing business logic, then serialize consistent responses. Separate data access and configuration; test both functions and endpoints.','Sketch route → service → repository.'],
['API & Flask','How would you protect API secrets?','Use secret storage or environment variables, least-privilege credentials and rotation. Avoid committing or logging tokens; never put server secrets in browser code. Use HTTPS.','What if a token accidentally gets committed? Revoke and rotate it immediately.'],
['API & Flask','How do you handle a slow external API?','Set connect/read timeouts, capture the failure, and retry transient errors with bounded exponential backoff and jitter. Respect rate-limit headers and idempotency. Use a fallback or communicate failure if appropriate.','Describe how to simulate a timeout in a test.'],
['SQL & Data','Explain primary keys and foreign keys.','A primary key uniquely identifies a row. A foreign key references a valid row in another table, enforcing relationships when enabled. Use stable IDs, not human-readable values that change.','Model orders and customers.'],
['SQL & Data','INNER JOIN versus LEFT JOIN?','INNER JOIN only returns matching rows. LEFT JOIN preserves every left row and fills missing right values with NULL. COUNT(right.id) counts matches rather than every left row.','Find customers without orders.'],
['SQL & Data','How do you prevent SQL injection?','Bind parameters using the database driver, validate expected fields, and restrict privileges. Do not concatenate untrusted user strings into SQL syntax. For dynamic identifiers use an allowlist.','Show a safe WHERE id = ? query.'],
['SQL & Data','What is a transaction?','A set of operations that commits or rolls back together. It maintains invariants even if one step fails. Keep transactions short and enforce database constraints.','Explain how to avoid partially updated records.'],
['SQL & Data','How do you process a large CSV?','Iterate rows rather than loading the entire file, validate schema and types, aggregate incrementally, and record rejected rows. Use batch writes and manage memory.','Describe how you would handle duplicates.'],
['SQL & Data','Why use an index?','An index can accelerate lookups, joins or sorting by maintaining a data structure on selected columns. It consumes disk space and can slow writes, so select based on query patterns and inspect execution plans.','Which column in a task table would you index for status lookups?'],
['Automation','What is idempotency?','Repeating an operation has the same intended effect as performing it once. A unique event key or idempotency key plus transactional handling can protect external side effects during retries.','Explain duplicate webhook delivery.'],
['Automation','What is a cron job?','A scheduler invokes a command at configured times. Check the timezone, overlap behavior, execution limits and monitoring. The job should handle failures and avoid duplicate work on retry.','Interpret 0 4 * * * and state the timezone.'],
['Automation','How do you prevent simultaneous scheduled jobs?','Use a distributed or database-backed lock with ownership and expiry, or a scheduler that guarantees one active run. Design an idempotent workflow as a second defense.','Why can an in-memory lock be insufficient across instances?'],
['Automation','Design a price-alert bot.','A scheduler fetches authorized price data with timeouts; normalizes it, stores a snapshot and evaluates alert thresholds. Notifications are queued with deduplication; retries and failures are logged. Configuration and tokens stay outside code.','Explain what occurs when the price service returns 429.'],
['Automation','How would you monitor a workflow?','Log structured run IDs, stages and outcomes; measure successes, failures, duration and retries. Alert on repeated failures and maintain a runbook with safe replay instructions. Never log secrets.','List three useful metrics.'],
['Automation','What is a dead-letter queue?','A queue for failed events that exceeded their retry policy or require manual handling. It preserves evidence for investigation and safe replay rather than losing events silently.','What information should a failed event record contain?'],
['Testing & Git','Unit test versus integration test?','A unit test isolates behavior, often using mocks. Integration tests verify multiple real components interact as expected. Both matter; test invalid, empty, duplicate and failure scenarios.','Provide a test case for a retry function.'],
['Testing & Git','What is mocking?','Creating a controlled replacement for a dependency, such as a fake HTTP client. It makes tests deterministic, avoids network costs and simulates failures. Test the real integration separately.','Describe mocking a 503 then 200.'],
['Testing & Git','How do you resolve a merge conflict?','Fetch updates, read conflicting changes and expected behavior, edit the correct combined version, run tests, stage and commit the resolution. Ask teammates if intent is unclear.','What are conflict markers?'],
['Testing & Git','What is CI/CD?','Continuous integration verifies changes with automated builds/tests; continuous delivery or deployment makes release repeatable. Define checks, manage configuration and verify the live workload.','Explain why a passing build alone is insufficient.'],
['Testing & Git','How do you troubleshoot a deployed service failure?','Check deployment status, first failed build/start stage, logs, environment configuration, health endpoint and dependency availability. Reproduce minimally, fix, test and verify the new release.','What if the app binds only to localhost?'],
['AI & Design','How do you make an LLM output reliable?','Define a structured output contract, validate types and allowed values, use representative evaluation cases, add retry or review paths, and monitor failures. Never blindly execute its text output.','Handle prompt injection in user-supplied input.'],
['AI & Design','Design an email classification automation.','Authorized incoming mail → redact unnecessary data → classify using rules or a model → validate category → route or review → write audit record. Avoid unapproved external transmission; deduplicate by stable message ID.','How would you assess accuracy?'],
['AI & Design','How do you distinguish authentication and authorization?','Authentication verifies identity, authorization evaluates what that identity may do. Always check permissions on the server at resource access. UI controls alone do not enforce access.','Explain ownership and role checks.'],
['AI & Design','Explain time complexity using a deduplication example.','A loop with list membership can approach O(n²), while a set supports average O(1) membership, making one pass average O(n). Memory is O(n). Complexity depends on data and hashing behavior.','What if input items are unhashable?'],
['AI & Design','What is a queue, and when would you use one?','A queue decouples accepting work from processing it, allowing slow jobs to run asynchronously. Configure acknowledgement, retry, capacity and duplicate handling.','When should a webhook acknowledge quickly?'],
['Remote & HR','Tell me about yourself.','Use a 45–60 second introduction: your current background, relevant automation/backend skills, one specific project you actually built, and why this role interests you. Avoid inventing quantified achievements.','Try it aloud without reading; record only factual evidence.'],
['Remote & HR','How do you handle an unclear task remotely?','Summarize your interpretation, ask targeted questions about inputs and acceptance criteria, propose a small first milestone, and confirm the scope in writing. Communicate changes early.','Give a real example from college or a personal project.'],
['Remote & HR','Tell me about a difficult bug you solved.','Use Situation, Task, Action, Result. Explain the observed problem, your responsibility, the reproduction and diagnosis, the specific change and verification. Mention lessons learned; quantify only if measured.','Practice with a genuine project issue.'],
['Remote & HR','How do you manage flexible working hours?','Describe your actual availability, planned overlap, how you prioritize deadlines, written updates and escalation of blockers. Agree on response times and deliverables instead of promising 24/7 availability.','State India time zone and your real class schedule.'],
['Remote & HR','Explain a portfolio project to a non-technical client.','Start with the workflow problem, the benefit users get, a simple demonstration, reliability safeguards and what remains to improve. Avoid jargon and keep the explanation honest.','Give a 90-second demo with a before/after example.'],
['Remote & HR','What would you ask a remote employer?','Ask about eligible work locations, hours overlap, deliverables, mentoring, review process, test environment, contract and pay terms. Never pay an unexplained hiring fee or share secret credentials.','Ask two role-specific technical questions.']
].map(([category,q,answer,practice])=>({category,q,answer,practice}));
const LABS=[
{id:'clean',title:'Data cleaning pipeline',category:'Python · CSV',description:'Normalize incoming records, ensure stable identity and reject missing values.',mode:'python',starter:`records = [" A12 ", "b23", "a12", "", "C34"]
# TODO: strip, uppercase, remove empty values and duplicates
print(records)`,solution:`records = [" A12 ", "b23", "a12", "", "C34"]
seen, cleaned = set(), []
for record in records:
    key = record.strip().upper()
    if key and key not in seen:
        cleaned.append(key)
        seen.add(key)
print(cleaned)`,expected:"['A12', 'B23', 'C34']",rubric:['Handles empty input','Normalizes before deduplicating','Maintains first-seen order']},
{id:'retry',title:'Reliable API retry',category:'REST API · Resilience',description:'Simulate a temporary service failure, rate limit and eventual success.',mode:'sim',rubric:['Cap attempts','Retry only transient issues','Stop after success']},
{id:'webhook',title:'Duplicate event guard',category:'Flask · Webhooks',description:'Process identical events exactly once in this simulation.',mode:'sim',rubric:['Track stable event ID','Reject duplicates','Document persistent storage for production']},
{id:'sql',title:'SQL task report',category:'SQLite · SQL',description:'Use parameterized SQL to count queued tasks.',mode:'python',starter:`import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE tasks (name TEXT, status TEXT)")
db.executemany("INSERT INTO tasks VALUES (?,?)",
    [("A","queued"),("B","done"),("C","queued")])
# TODO: count tasks with queued status
db.close()`,solution:`import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE tasks (name TEXT, status TEXT)")
db.executemany("INSERT INTO tasks VALUES (?,?)",
    [("A","queued"),("B","done"),("C","queued")])
count = db.execute("SELECT COUNT(*) FROM tasks WHERE status=?", ("queued",)).fetchone()[0]
print(count)
db.close()`,expected:'2',rubric:['Use bound parameter','Return a count','Close connection']},
{id:'classify',title:'Validate AI classification',category:'AI · Validation',description:'Reject malformed or out-of-contract structured outputs.',mode:'python',starter:`import json
data = ['{"category":"billing"}', '{"category":"unknown"}', 'broken']
# TODO: parse each record and count valid records
print(0)`,solution:`import json
data = ['{"category":"billing"}', '{"category":"unknown"}', 'broken']
allowed = {"billing", "technical", "other"}
valid = 0
for raw in data:
    try:
        row = json.loads(raw)
        if isinstance(row, dict) and row.get("category") in allowed:
            valid += 1
    except (ValueError, TypeError):
        continue
print(valid)`,expected:'1',rubric:['Handle invalid JSON','Check allowed values','Do not execute input text']},
{id:'tests',title:'Regression test challenge',category:'Testing · Functions',description:'Fix the normalization function and add assertions.',mode:'python',starter:`def normalize(value):
    return value.lower()
assert normalize(" A ") == "a"
assert normalize("") == ""
print("All tests pass")`,solution:`def normalize(value):
    return value.strip().lower()
assert normalize(" A ") == "a"
assert normalize("") == ""
assert normalize("B") == "b"
print("All tests pass")`,expected:'All tests pass',rubric:['Fix whitespace issue','Preserve empty input','Add an uppercase test']}
];
const PROJECTS=[
{id:'report',title:'Daily reporting automation',stack:'Python · CSV · SQLite',duration:'2–3 days',problem:'A team manually cleans incoming sales rows every morning. Build a script that validates and deduplicates records, stores a run history, and writes a summary report.',steps:['Define sample CSV schema and stable record IDs','Parse and normalize rows; quarantine malformed rows with reasons','Calculate summary and write a separate output file safely','Store run status and unique IDs in SQLite','Add tests for invalid amount, empty file and duplicate rows','Write README with setup, example input/output and troubleshooting'],deliverable:'Git repo with script, tests, sample data, example report and a 90-second demo.'},
{id:'api',title:'Task tracker REST API',stack:'Flask · SQLite · HTTP',duration:'3–4 days',problem:'A remote team wants a simple API to track repetitive jobs. Build CRUD endpoints with server-side validation, durable state and clear errors.',steps:['Describe API contract and table schema','Build health, list, create and update routes','Use parameterized SQL and transactions','Add error handling and authorization design; do not deploy insecure real data','Write Flask test-client tests for valid and invalid inputs','Document local setup, deployment requirements and smoke tests'],deliverable:'Documented API, test suite and example requests. Deploy a demo with synthetic data only.'},
{id:'alerts',title:'Reliable alert workflow',stack:'REST · Scheduling · Logging',duration:'3–4 days',problem:'A scheduled workflow reads authorized price or status data and sends a notification when a condition changes, without spamming.',steps:['Define input contract, alert rule and dry-run mode','Build fake API response fixture and client with timeout','Normalize response and persist latest state','Implement idempotency and bounded retries','Create schedule configuration and structured logs','Test duplicates, timeouts and recovery; document limitations'],deliverable:'Demo using fake input, logs, runbook and test cases; optional authorized live integration.'},
{id:'ai',title:'AI-assisted support triage',stack:'JSON · Rules · Human review',duration:'2–3 days',problem:'Help triage support messages into categories using a deterministic baseline and optional authorized AI extraction.',steps:['Create synthetic labeled message dataset','Define output schema and allowlisted values','Implement baseline classification and output validation','Route ambiguous or malformed items to human review','Evaluate accuracy and record failure examples','Write README, privacy notes and a short demo'],deliverable:'Offline demo, evaluation report and clear description of optional AI integration.'}
];
const RESOURCES=[
['Python tutorial','https://docs.python.org/3/tutorial/','Official reference for Python syntax, functions, modules and data structures.','Python'],
['Python standard library','https://docs.python.org/3/library/','Reference for csv, json, pathlib, logging, datetime and more.','Python'],
['HTTP overview','https://developer.mozilla.org/en-US/docs/Web/HTTP','Methods, headers, status codes and browser/API concepts.','API'],
['Requests documentation','https://requests.readthedocs.io/en/latest/','HTTP clients, timeouts, sessions and error handling.','API'],
['Flask documentation','https://flask.palletsprojects.com/en/stable/','Routes, request lifecycle, JSON, testing and deployment.','Backend'],
['SQLite Python guide','https://docs.python.org/3/library/sqlite3.html','Parameterized queries, transactions and Python database interfaces.','Data'],
['unittest documentation','https://docs.python.org/3/library/unittest.html','Assertions, unit tests and repeatable test suites.','Testing'],
['Pro Git book','https://git-scm.com/book/en/v2','Git basics, branches, remotes and collaboration.','Git'],
['GitHub Skills','https://skills.github.com/','Hands-on GitHub collaboration and repository practice.','Git'],
['Render documentation','https://render.com/docs','Read the current deployment steps and plan limits for web and static services.','Deployment'],
['Make Academy','https://academy.make.com/','Visual workflow automation fundamentals; account and plan limits may apply.','No-code'],
['n8n documentation','https://docs.n8n.io/','Nodes, triggers, expressions and workflow errors.','No-code'],
['OpenAI developer docs','https://platform.openai.com/docs/overview','Optional LLM integration and structured output concepts; API usage may incur cost.','AI'],
['FoundRole interview guide','https://www.foundrole.com/blog/your-first-tech-interview-how-to-ace-it-with-no-experience','Connected-source guidance: clarify coding problems, present portfolio evidence and use STAR for behavioral stories.','Interview'],
['FoundRole','https://www.foundrole.com/','Search remote junior Python automation and integration roles; verify country eligibility and hours in each ad.','Career'],
['LeetCode','https://leetcode.com/','Practice Python fundamentals, hash maps, strings and arrays.','Practice']
].map(([title,url,description,category])=>({title,url,description,category}));
const DAY_TASKS=['Trace variables; run input validation with edge cases.','Filter and count records; practice sets and dictionaries.','Write small pure functions and error handling.','Parse a CSV and export a JSON summary.','Clean duplicates and audit rejected records.','Generate portable, safe output files.','Read a simulated HTTP response; identify methods and codes.','Configure a dummy API token safely with environment variables.','Simulate retries, timeout and rate-limit handling.','Build and run a Flask health route locally.','Create and validate a task endpoint.','Design a webhook with duplicate protection.','Insert and query tasks with bound parameters.','Write join and aggregation queries.','Demonstrate rollback on a duplicate constraint.','Draw a trigger-condition-action workflow.','Convert UTC to IST and plan a safe schedule.','Add structured logging and a recovery runbook.','Write and run tests for your automation.','Reproduce a real bug and write a regression test.','Review a security checklist and fix risks.','Create a Git branch and a reviewable commit.','Practice shell commands and create a virtual environment.','Write deployment and smoke-test steps.','Design a structured extraction prompt and validation.','Draw a Make/n8n-style workflow with an error path.','Evaluate outputs against a small labeled dataset.','Write a remote task scope and async status update.','Practice a portfolio explanation and mock coding round.','Take a mock interview and prepare two targeted applications.'];
const expansion = typeof module !== 'undefined' ? require('./advanced.js') : ACADEMY_EXPANSION;
MODULES.push(...expansion.modules);
INTERVIEWS.push(...expansion.interviews);
PROJECTS.push(...expansion.projects);
RESOURCES.push(...expansion.resources);
DAY_TASKS.push(...expansion.modules.flatMap(m=>m.lessons.map(l=>l.task)));
const DATA={modules:MODULES,interviews:INTERVIEWS,labs:LABS,projects:PROJECTS,resources:RESOURCES,days:DAY_TASKS,programs:expansion.programs,skillGroups:expansion.skillGroups};
if(typeof module!=='undefined')module.exports=DATA;
