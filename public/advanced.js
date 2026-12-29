'use strict';
// Expanded original course material. Keep stable IDs; the core 30 lessons remain unchanged.
const ACADEMY_EXPANSION=(()=>{
const L=(title,goal,theory,points,code,output,flow,task,q,options,correct,why,runtime='standard')=>({title,goal,theory,points,code,output,flow,task,quiz:{q,options,correct,why},runtime});
const M=(id,title,icon,color,level,description,source,lessons)=>({id,title,icon,color,level,description,source,lessons});
const modules=[
M('syntax','Python from zero','01','#5ee6c3','Foundation','Install Python, understand syntax and build beginner control-flow programs.','https://docs.python.org/3/tutorial/',[
L('Setup, expressions and print','Write and run your first Python script.','Python executes statements in order. Install Python 3, create a file such as hello.py, and run python hello.py from a terminal. Indentation groups statements; use four spaces consistently. Expressions evaluate to values, and assignment binds an identifier to a value. Python does not require type declarations for simple variables.',['Check python --version (or python3 --version).','Use +, -, *, /, //, % and **. Division / produces a float.','Use meaningful names and print() to inspect results; comments start with #.'],`name = "Rahul"
hours = 2
days = 5
print(f"Hello, {name}")
print("Practice hours:", hours * days)`,'Hello, Rahul\nPractice hours: 10',['Install','Write file','Run','Inspect'],'Make a calculator for addition, subtraction, multiplication and division. Guard division by zero.','What is 7 // 2?',['3.5','3','4','1'],1,'Floor division returns the floor of the quotient.'),
L('Conditions, loops and patterns','Solve beginner problems with if, for and while.','Conditions make a decision using truth values. A for loop traverses an iterable, while a while loop repeats until a condition becomes false. range(start, stop, step) excludes the stop value. Avoid unbounded while loops unless you intentionally have a stop mechanism. Trace variable values by hand before running.',['Use elif for mutually exclusive branches.','Use break to exit and continue to skip an iteration.','Use nested loops only when the problem needs them.'],`n = 5
for row in range(1, n + 1):
    print("*" * row)
print(sum(range(1, n + 1)))`,'*\n**\n***\n****\n*****\n15',['Input','Loop','Build','Print'],'Write even/odd, multiplication table and pyramid programs in the program bank.','What values does range(1,4) produce?',['1,2,3,4','0,1,2,3','1,2,3','4 only'],2,'The stop is exclusive.'),
L('Input, strings and edge cases','Read text safely, slice strings and normalize input.','input() always returns a string. For a numeric program, parse with int or float inside a try block and decide what happens on invalid input. Strings are immutable: slicing and methods return new strings. Slices use start, stop (excluded), and step. Normalize whitespace and case before comparing user input.',['strip() removes leading and trailing whitespace.','Use f-strings to format output.','Test empty string, invalid number and boundary values.'],`raw = "  Radar  "
word = raw.strip().lower()
print(word[::-1])
print(word == word[::-1])
try:
    print(int("abc"))
except ValueError:
    print("Invalid number")`,'radar\nTrue\nInvalid number',['Read','Normalize','Check','Report'],'Implement a palindrome checker, then test mixed case and empty input. For browser labs use predefined input variables rather than blocking input().','What type does input() return?',['int','str','bool','None'],1,'The input text must be parsed explicitly.')]),
M('structures','Data structures & algorithms','DS','#9ea9ff','Core','Master list, tuple, dict, set, stack, queue, sorting and complexity.','https://docs.python.org/3/tutorial/datastructures.html',[
L('Collections and comprehensions','Choose a suitable collection for a task.','Lists preserve order and support indexed access; tuples are immutable sequences; dicts map unique keys to values; sets track unique hashable values. A comprehension creates a collection from an iterable. Prefer an ordinary loop if the transformation contains multiple branches or side effects. A list membership check is O(n), while dict and set lookups are usually O(1) average.',['Use set when uniqueness matters.','Use dict.get for optional keys.','Use comprehensions for readable transformations.'],`names = ["a", "b", "a", "c"]
counts = {}
for name in names:
    counts[name] = counts.get(name, 0) + 1
print(counts)
print(sorted(set(names)))`,"{'a': 2, 'b': 1, 'c': 1}\n['a', 'b', 'c']",['Collect','Count','Dedup','Sort'],'Solve frequency counting, duplicate detection and dictionary merge.','Which collection is ideal for a unique-ID membership test?',['list','str','set','float'],2,'Sets use hash-based lookup and enforce uniqueness.'),
L('Searching, sorting and Big O','Explain how algorithm cost grows as input grows.','Linear search checks candidates in order and works for unsorted input. Binary search repeatedly halves a sorted range, taking O(log n) comparisons. Python sorted() is stable: equal keys retain their original relative order. Think about time and extra storage: a nested pair loop often grows quadratically.',['Binary search needs sorted input.','Use key= to sort records by fields.','Measure or estimate complexity; avoid sorting repeatedly inside a loop.'],`from bisect import bisect_left
items = [4, 7, 11, 16, 20]
i = bisect_left(items, 11)
print(i if i < len(items) and items[i] == 11 else -1)
jobs = [("B", 2), ("A", 1)]
print(sorted(jobs, key=lambda job: job[1]))`,"2\n[('A', 1), ('B', 2)]",['Sorted data','Divide','Compare','Locate'],'Implement binary search without bisect; test missing and first/last values.','Binary search time on a sorted array?',['O(n²)','O(n)','O(log n)','O(1) in all cases'],2,'The remaining interval halves each step.'),
L('Stacks, queues and recursion','Use data structures to represent pending work.','A stack is last-in first-out (LIFO); a queue is first-in first-out (FIFO). Python list append/pop work well as a stack; collections.deque supports efficient append and popleft for queues. Recursion solves a problem using smaller instances and needs a base case. In production queues, acknowledgements and retries matter.',['Stacks fit balanced-delimiter checks.','Queues fit ordered task processing.','Use recursion carefully; Python has a recursion limit.'],`from collections import deque
queue = deque(["fetch", "clean", "report"])
while queue:
    print(queue.popleft())
def factorial(n):
    return 1 if n <= 1 else n * factorial(n - 1)
print(factorial(5))`,'fetch\nclean\nreport\n120',['Enqueue','Dequeue','Process','Complete'],'Use a stack for balanced parentheses and a queue for task processing.','What order is a stack?',['FIFO','LIFO','Random','Priority only'],1,'The newest pushed item is popped first.')]),
M('oop','Object-oriented Python','OO','#ffcc82','Core','Learn classes, objects, composition, polymorphism and dataclasses.','https://docs.python.org/3/tutorial/classes.html',[
L('Classes, objects and methods','Group related state and behavior in a reusable object.','A class defines a type; an instance has its own state. __init__ initializes attributes, and self refers to the specific instance. A method is a function bound to an instance. Prefer plain functions for simple stateless actions and classes for clients that hold configuration or state.',['Instance attributes are per object.','Class attributes are shared, so avoid mutable class defaults.','Expose methods for stable operations.'],`class Task:
    def __init__(self, name):
        self.name = name
        self.done = False
    def complete(self):
        self.done = True
task = Task("daily report")
task.complete()
print(task.name, task.done)`,'daily report True',['Class','Instance','Method','State'],'Create a ReportJob class with a run method and status.','What does self refer to?',['The current instance','A global variable','The parent package','A class name only'],0,'Instance methods receive the object they operate on.'),
L('Inheritance, polymorphism and composition','Swap service implementations without rewriting workflow logic.','Inheritance expresses an is-a relationship, while composition constructs behavior using collaborators. Polymorphism lets implementations share an interface. Dependency injection passes a dependency in rather than creating it inside a function; it is useful for testing API clients. Prefer composition when components should change independently.',['Avoid deep class hierarchies.','Define narrow interfaces.','Inject a fake sender for tests.'],`class ConsoleSender:
    def send(self, message):
        print("Sent:", message)
class ReportWorkflow:
    def __init__(self, sender):
        self.sender = sender
    def run(self):
        self.sender.send("report ready")
ReportWorkflow(ConsoleSender()).run()`,'Sent: report ready',['Workflow','Sender interface','Implementation','Result'],'Create a MemorySender recording messages and test without external services.','Why inject a dependency?',['To make components less testable','To hardcode secrets','To swap behavior and test independently','To disable errors'],2,'Injection decouples the caller from one concrete implementation.'),
L('Dataclasses and type hints','Describe structured data contracts in maintainable Python.','Type hints communicate intent to tools and readers; they do not automatically validate inputs at runtime. A dataclass generates methods such as initialization and representation from fields. Use frozen=True for immutable instances where appropriate. Validate external inputs separately and use static analysis in CI.',['Use list[str], dict[str,int], and optional values.','Dataclasses are useful for configuration and records.','Avoid mutable defaults; use default_factory for lists.'],`from dataclasses import dataclass
@dataclass(frozen=True)
class Event:
    event_id: str
    count: int
event = Event("evt-1", 3)
print(event.event_id, event.count)`,'evt-1 3',['Schema','Construct','Validate externally','Consume'],'Write a dataclass for a report configuration and add validation.','Do type hints enforce types at runtime by default?',['Yes always','No','Only on Windows','Only for strings'],1,'Annotations are normally metadata for tooling and readers.')]),
M('python-advanced','Advanced Python language','λ','#c59bff','Advanced','Iterators, generators, decorators, context managers, packages and typing.','https://docs.python.org/3/reference/',[
L('Iterators, generators and lazy pipelines','Process large data streams without loading every item.','An iterable can produce an iterator via iter(); next() consumes one element until StopIteration. A generator uses yield and preserves execution state between values. Lazy pipelines reduce memory consumption for large files, but are one-shot unless recreated and may defer errors until iteration.',['Use generator expressions for streaming transforms.','Use itertools.islice for a bounded preview.','Avoid converting a huge stream to a list unnecessarily.'],`from itertools import islice
def squares():
    n = 1
    while True:
        yield n * n
        n += 1
print(list(islice(squares(), 5)))`,'[1, 4, 9, 16, 25]',['Generate','Filter','Transform','Consume'],'Build a generator reading only valid records.','What does yield do?',['Ends the process','Pauses a generator and emits a value','Creates a list','Only prints text'],1,'A generator resumes where it last yielded.'),
L('Decorators and context managers','Reuse cross-cutting behavior and guaranteed cleanup.','A decorator receives a callable and returns a callable, which can add logging, timing or validation. functools.wraps preserves metadata. Context managers implement enter/exit behavior around a with block, ensuring cleanup on errors. Use contextlib.contextmanager for concise setup/teardown logic.',['Avoid hiding critical side effects in decorators.','Use with for files and resource lifetimes.','Use try/finally to release resources.'],`from functools import wraps
def trace(fn):
    @wraps(fn)
    def wrapped(*args, **kwargs):
        print("start", fn.__name__)
        result = fn(*args, **kwargs)
        print("done")
        return result
    return wrapped
@trace
def add(a, b):
    return a + b
print(add(2, 3))`,'start add\ndone\n5',['Call','Wrapper','Original function','Return'],'Create a context manager for a run log; ensure cleanup on a deliberate error.','Which helper preserves a decorated function name?',['sorted','functools.wraps','enumerate','range'],1,'wraps copies metadata from the wrapped callable.'),
L('Modules, packaging and dependency hygiene','Organize production scripts with clear entry points and pinned dependencies.','Modules are Python files; packages group related modules. Absolute imports clarify boundaries. A virtual environment isolates packages, and a pyproject.toml describes a project and build metadata. Pin dependencies for reproducible deployments and review transitive packages. Avoid shipping secrets or local virtual environments.',['Use if __name__ == "__main__" for executable modules.','Separate domain code, adapters, and tests.','Record setup steps in README and keep dependency lists small.'],`def main():
    print("automation entry point")
if __name__ == "__main__":
    main()`,'automation entry point',['Module','Package','Entry point','Deploy'],'Create a project with python -m venv .venv, a src package, test directory, and pyproject.toml.','Why pin dependencies?',['To ignore updates forever','To improve reproducibility','To store API tokens','To avoid testing'],1,'Pinned versions let you recreate the tested environment.')]),
M('text','Regex & structured text','Rx','#ff9abc','Core','Extract fields, parse logs, normalize text and work with dates.','https://docs.python.org/3/library/re.html',[
L('Regular expressions','Extract useful details from messy but structured text.','Regex describes text patterns. Raw strings avoid confusing Python escapes with regex escapes. Use anchors when matching an entire field, groups to capture pieces and quantifiers to describe repetitions. re.fullmatch validates the entire string; re.search finds a substring. Prefer parsers for nested HTML or JSON.',['Use re.compile for repeated use.','Escape user-provided literal patterns.','Avoid patterns with expensive nested quantifiers.'],`import re
text = "task=T42 status=200; task=T43 status=503"
pattern = re.compile(r"task=(T[0-9]+) status=([0-9]{3})")
print(pattern.findall(text))`,"[('T42', '200'), ('T43', '503')]",['Raw log','Pattern','Capture','Records'],'Extract ID and status from log lines, then count failures.','Which method validates the whole string?',['re.search','re.findall','re.fullmatch','str.split'],2,'fullmatch succeeds only if the entire input matches.'),
L('JSON schemas and safe parsing','Turn incoming messages into validated records.','JSON syntax validity does not guarantee the shape you need. Parse text, check object type, required keys, field types and bounds. Preserve source errors separately. For real services use a validation library such as Pydantic or JSON Schema, and never eval untrusted content.',['Reject missing or incorrectly typed fields.','Do not confuse bool with int when strictly validating.','Reject excessive payload sizes at the service edge.'],`import json
def parse(raw):
    data = json.loads(raw)
    if not isinstance(data, dict) or type(data.get("count")) is not int:
        raise ValueError("count must be an integer")
    return data["count"]
print(parse('{"count": 7}'))`,'7',['Decode','Check type','Validate','Return'],'Try missing count, a Boolean and an array. Add a range check.','Why avoid eval for JSON?',['It is always slower','It executes code, not merely data parsing','It cannot parse strings','It encrypts data'],1,'Untrusted content should be parsed as data, not executed.'),
L('Time zones, dates and durations','Make scheduled reports deterministic across regions.','Naive datetime objects have no timezone. Store aware timestamps in UTC and convert to a target timezone for display. ISO 8601 strings preserve context if include offset. For durations use timedelta. Schedule by explicit time zone and consider daylight-saving transitions and missed runs.',['Use datetime.now(timezone.utc) for current aware UTC time.','Use zoneinfo for named time zones.','Test date boundaries and daylight-saving regions.'],`from datetime import datetime, timezone, timedelta
stamp = datetime(2026, 1, 1, 4, tzinfo=timezone.utc)
ist = timezone(timedelta(hours=5, minutes=30))
print(stamp.astimezone(ist).isoformat())`,'2026-01-01T09:30:00+05:30',['UTC','Convert','Display','Schedule'],'Compute the India time for a UTC schedule, then use zoneinfo for a DST zone.','What does a timezone-aware timestamp contain?',['Only the date','Time plus timezone or offset information','A database password','A file path'],1,'Aware values identify offset or timezone rules.')]),
M('os-automation','File, OS & CLI automation','$_','#7db7ff','Applied','Build safe file utilities, command-line scripts and subprocess workflows.','https://docs.python.org/3/library/pathlib.html',[
L('File organization, backups and hashing','Automate file sorting without destructive changes.','Use pathlib for paths and shutil for copying. Start with a dry run, check destinations and avoid following unexpected symlinks. Hashing can identify identical content, but compare intended files before removing anything. Keep backups and only delete files after an explicit user review.',['Use tempfile in exercises and test on synthetic files.','Use shutil.copy2 to preserve common metadata.','Keep source, staging and output folders separate.'],`from pathlib import Path
from tempfile import TemporaryDirectory
import shutil
with TemporaryDirectory() as folder:
    root = Path(folder)
    source = root / "report.txt"
    source.write_text("sample")
    target = root / "backup.txt"
    shutil.copy2(source, target)
    print(target.read_text())`,'sample',['Scan','Plan','Copy safely','Verify'],'Build a dry-run file sorter; never operate on real files without preview and backup.','Why preview a file operation?',['To make it slower','To avoid unintended moves or overwrites','To remove permissions','To bypass access controls'],1,'A dry run lets the operator verify the planned side effects.'),
L('CLI with argparse and config','Make a script configurable for non-technical users.','A command-line interface exposes explicit flags and validates arguments. argparse provides generated help and type conversion. Environment variables hold deployment configuration; never put secret values in command history. Use sensible defaults, meaningful exit codes and dry-run behavior.',['Keep business logic separate from argument parsing.','Use --help and informative validation errors.','Fail with nonzero exit status when an operation fails.'],`import argparse
parser = argparse.ArgumentParser()
parser.add_argument("--limit", type=int, default=10)
parser.add_argument("--dry-run", action="store_true")
args = parser.parse_args(["--limit","3","--dry-run"])
print(args.limit, args.dry_run)`,'3 True',['Arguments','Parse','Validate','Execute'],'Create a script with --source, --output and --dry-run; keep destructive options disabled by default.','What is argparse used for?',['Database transactions','Command-line argument parsing','HTTP routes','Encryption'],1,'argparse defines flags, parsing and usage messages.'),
L('Subprocess execution and safety','Run an authorized external command with explicit arguments and limits.','subprocess.run executes another program. Pass a sequence of arguments with shell=False; avoid interpolating untrusted input into shell commands. Set a timeout, capture output and check the return code. Use an allowlist if command choices come from data. This is a local-only example because browser Python cannot spawn operating-system processes.',['Use sys.executable for the current Python interpreter.','Capture output only when needed; avoid logging sensitive arguments.','Use check=True, timeout and bounded inputs.'],`import subprocess
import sys
result = subprocess.run(
    [sys.executable, "-c", "print('worker finished')"],
    capture_output=True, text=True, check=True, timeout=5)
print(result.stdout.strip())`,'worker finished',['Validate args','Spawn process','Check exit','Read output'],'Run this locally and handle subprocess.TimeoutExpired. Do not run untrusted commands.','Which approach avoids shell injection?',['Concatenate a shell string','Pass an argument list with shell=False','Disable logging only','Use eval'],1,'An explicit argument list avoids shell interpretation.','local')]),
M('office','Excel, pandas & reporting','XL','#8be49d','Applied','Automate spreadsheets, CSV pipelines, data summaries and report generation.','https://openpyxl.readthedocs.io/en/stable/',[
L('Pandas data cleaning','Use tabular transformations and export a clean result.','pandas DataFrames model tables. Load a CSV, inspect columns and missing values, normalize text, convert types, filter invalid rows and aggregate. Use vectorized operations where clear. Preserve rejected records and do not overwrite source files. Install pandas locally for this example.',['Use to_numeric(errors="coerce") and explicitly handle invalid rows.','Use drop_duplicates(subset=...) for stable IDs.','Use groupby and aggregation for summaries.'],`import pandas as pd
from io import StringIO
df = pd.read_csv(StringIO("id,amount\\n1,20\\n2,30\\n1,20"))
clean = df.drop_duplicates(subset=["id"])
print(int(clean["amount"].sum()))`,'50',['Read','Clean','Aggregate','Export'],'Install pandas in a virtual environment; add an invalid amount and quarantine it.','Which pandas method groups records?',['groupby','open','enumerate','socket'],0,'groupby partitions rows by keys for aggregation.','local'),
L('Excel with openpyxl','Create and update XLSX reports programmatically.','openpyxl reads and writes modern Excel workbooks. Load data using explicit sheets and cell ranges, set headers, formulas and formats, then save to a new output file. It does not recalculate formulas; Excel or another spreadsheet engine handles recalculation. Use a temporary file for practice.',['Install openpyxl locally.','Use data_only only when reading cached formula results.','Avoid editing the sole original report; save to another path.'],`from openpyxl import Workbook, load_workbook
from tempfile import TemporaryDirectory
from pathlib import Path
with TemporaryDirectory() as folder:
    path = Path(folder) / "report.xlsx"
    wb = Workbook()
    ws = wb.active
    ws.append(["Item", "Amount"])
    ws.append(["Demo", 50])
    wb.save(path)
    print(load_workbook(path).active["B2"].value)`,'50',['Create workbook','Write cells','Save','Verify'],'Add a total formula and currency number format, then open report locally.','Does openpyxl calculate Excel formulas?',['Yes, always','No, it stores formulas; another engine calculates','Only on mobile','Only with JSON'],1,'openpyxl is primarily a file library, not a formula calculation engine.','local'),
L('Generate reports from data','Create auditable scheduled summaries with Python standard library.','Define report schema and grouping criteria before coding. Use csv.DictWriter and explicit field names for data exchange. Compute counts, totals and rejected rows, then validate output. Logs should include run ID and counts, not confidential contents. Use a sample report in your portfolio.',['Validate totals against known fixtures.','Use CSV for simple portable exports.','Add timestamp and run ID in production metadata.'],`import csv, io
output = io.StringIO()
writer = csv.DictWriter(output, fieldnames=["status","count"], lineterminator="\\n")
writer.writeheader()
writer.writerows([{"status":"ok","count":4},{"status":"failed","count":1}])
print(output.getvalue().strip())`,'status,count\nok,4\nfailed,1',['Collect','Aggregate','Write CSV','Check'],'Write an HTML or CSV run summary with failure details.','What enables report auditing?',['Random results','Run ID, counts, source and validation','Overwriting inputs','No logs'],1,'Reproducible inputs and run metadata help trace reports.')]),
M('web-automation','Web scraping & browser RPA','WEB','#66d4fa','Applied','Use authorized HTML extraction, Playwright locators and safe browser workflows.','https://playwright.dev/python/docs/intro',[
L('HTML parsing and authorized extraction','Extract public or authorized structured information from HTML.','A parser understands HTML structure more reliably than regex. Beautiful Soup can select elements with CSS selectors; Python HTMLParser is available without extra packages. Prefer official APIs. Check permission, site terms and robots guidance, use conservative request rates, and avoid collecting sensitive personal data or bypassing access controls.',['Use stable semantic selectors if available.','Extract only necessary fields, validate output and respect rate limits.','Test on saved HTML fixtures; do not scrape authenticated or protected pages without permission.'],`from html.parser import HTMLParser
class Titles(HTMLParser):
    def __init__(self):
        super().__init__()
        self.active = False
        self.titles = []
    def handle_starttag(self, tag, attrs):
        if tag == "h2": self.active = True
    def handle_endtag(self, tag):
        if tag == "h2": self.active = False
    def handle_data(self, data):
        if self.active: self.titles.append(data.strip())
parser = Titles()
parser.feed("<h2>Report</h2><h2>Summary</h2>")
print(parser.titles)`,"['Report', 'Summary']",['Authorized HTML','Parse','Select','Validate'],'Install beautifulsoup4 locally; use BeautifulSoup(html, "html.parser").select("h2") on the same fixture.','Best first option for reliable data access?',['Bypass login','Use the official API or authorized source','Ignore rate limits','Extract all personal data'],1,'Authorized APIs are usually more stable and respecting data access is essential.'),
L('Playwright and Selenium browser testing','Automate a browser interaction using stable locators.','Browser automation is useful for testing your own apps and authorized repetitive workflows. Playwright provides auto-waiting locators and browser contexts. Selenium provides WebDriver-based control. Prefer accessible roles or test IDs to fragile positional selectors; verify the resulting page instead of relying on fixed sleeps. Install playwright and its Chromium browser locally.',['Use separate test contexts and synthetic records.','Prefer locators over raw coordinates.','Use explicit assertions; never automate CAPTCHA bypass.'],`from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page()
    page.set_content("""<button id="save">Save</button><script>document.getElementById("save").onclick=()=>document.getElementById("save").textContent="Saved";</script>""")
    page.get_by_role("button", name="Save").click()
    print(page.get_by_role("button", name="Saved").inner_text())
    browser.close()`,'Saved',['Open fixture','Locate button','Click','Assert'],'Run pip install playwright and python -m playwright install chromium locally; extend the test with accessible form validation.','What makes a browser test resilient?',['Hardcoded screen coordinates','Semantic locators and assertions','Fixed 30-second sleeps','Ignoring errors'],1,'Semantic locators and assertions reduce flakiness.','local'),
L('RPA and workflow boundaries','Design a reliable attended or unattended automation.','Robotic process automation automates repetitive UI actions when APIs are unavailable. Tools like UiPath or browser drivers rely on selectors, retries and exception handling. Map the process, identify mutation points, use a human approval gate for consequential operations, and maintain a recovery path. Prefer APIs when supported.',['Distinguish read-only extraction from side effects.','Record step status and screenshots only when appropriate.','Use safe retries for idempotent steps, and manual review for ambiguous results.'],`steps = [("open app", True), ("read report", True), ("submit", False)]
for step, approved in steps:
    if not approved:
        print("review:", step)
        break
    print("execute:", step)`,'execute: open app\nexecute: read report\nreview: submit',['Map process','Check authority','Execute','Review gate'],'Map an attended invoice report workflow in UiPath or Playwright with a dry-run switch; use test records.','When should an RPA flow pause?',['When a consequential action needs approval','Never','Before every print','Only at startup'],0,'A human gate prevents ambiguous or unauthorized side effects.')]),
M('api-advanced','API integrations at scale','HTTP','#a3a6ff','Advanced','Build pagination, resilient clients, token refresh, webhook verification and mocks.','https://requests.readthedocs.io/en/latest/',[
L('Requests sessions and pagination','Fetch all pages with explicit timeouts and validation.','A paginated API returns a limited set of records and a next cursor or link. Iterate until there is no next value, while tracking seen cursors to prevent loops and imposing page limits. requests.Session reuses connections and holds common headers. Use an authorized API, explicit timeout, raise_for_status and schema validation.',['Never hardcode API tokens; pass from the environment.','Check next cursor, deduplicate IDs and limit requests.','Use fake pages for deterministic tests.'],`pages = {"start": (["A", "B"], "next"), "next": (["C"], None)}
cursor, result, seen = "start", [], set()
while cursor is not None and cursor not in seen:
    seen.add(cursor)
    rows, cursor = pages[cursor]
    result.extend(rows)
print(result)`,"['A', 'B', 'C']",['Request page','Validate','Follow cursor','Combine'],'Implement a real requests.Session().get(url, params={"cursor": cursor}, timeout=10) on an authorized test API; simulate repeated cursor.','How do you avoid infinite pagination?',['No limit','Detect repeated cursors and cap pages','Retry everything','Delete all rows'],1,'A visited-cursor set plus bounded pages guards against bad responses.'),
L('Webhook verification with HMAC','Authenticate a message and separate verification from processing.','Webhook providers often sign the raw request body using a shared secret. Use the exact provider-specific signing scheme and constant-time digest comparison. Verify timestamp freshness when specified, and persist the event ID for replay protection. A valid signature establishes integrity, not business authorization for every action.',['Use hmac.compare_digest rather than plain equality.','Do not log the signing secret.','Use timestamp and event IDs to mitigate replay.'],`import hmac, hashlib
secret = b"demo-only"
body = b'{"id":"evt1"}'
signature = hmac.new(secret, body, hashlib.sha256).hexdigest()
computed = hmac.new(secret, body, hashlib.sha256).hexdigest()
print(hmac.compare_digest(signature, computed))`,'True',['Raw body','Compute HMAC','Compare','Process'],'Modify one byte and verify the signature no longer matches. In production follow provider docs and rotate secrets.','Why compare digests with compare_digest?',['To avoid timing leakage in comparison','To decrypt the body','To avoid HTTPS','To create a cursor'],0,'Constant-time comparison helps reduce timing attacks.'),
L('OAuth, refresh and API client testing','Handle scoped credentials and isolate network failures in tests.','OAuth access tokens authorize a defined scope and may expire; refresh tokens can obtain new access tokens when supported. Never embed a client secret in browser code. Use provider-specific OAuth flows and store credentials securely. An API client should expose a narrow interface and use dependency injection or mocks for failures.',['Treat 401 as an authentication problem; refresh only when contract permits.','Apply least privilege and revoke leaked credentials.','Mock response codes in tests, then test real integration separately.'],`from unittest.mock import Mock
client = Mock()
client.get.side_effect = [{"status":503}, {"status":200,"body":"ok"}]
for _ in range(2):
    response = client.get()
    if response["status"] == 200:
        print(response["body"])
        break
print(client.get.call_count)`,'ok\n2',['Request','Transient failure','Retry','Check mock'],'Use pytest monkeypatch or unittest.mock to simulate timeouts and malformed JSON.','Why use a mocked API in unit tests?',['To avoid verifying behavior','To produce deterministic errors and avoid live costs','To access private APIs','To leak credentials'],1,'Mocks let tests cover errors without depending on a real service.')]),
M('messaging','Email, notifications & webhooks','MSG','#ffadbd','Applied','Build authorized notifications, message templates, approval and event delivery.','https://docs.python.org/3/library/email.message.html',[
L('Email report composition and SMTP','Build a safe, reusable message without sending during practice.','EmailMessage constructs subject, sender, recipients and message content. SMTP delivers messages; authenticate only to an authorized provider with secure credentials and TLS. Do not log tokens or send unapproved messages. In tests inspect a draft, use a sandbox mailbox and deduplicate send requests.',['Use environment variables for SMTP credentials.','Use approved recipients and minimal attachments.','Test draft composition before any external send.'],`from email.message import EmailMessage
msg = EmailMessage()
msg["Subject"] = "Daily report"
msg["From"] = "sender@example.com"
msg["To"] = "review@example.com"
msg.set_content("Processed 3 records.")
print(msg["Subject"])
print(msg.get_content().strip())`,'Daily report\nProcessed 3 records.',['Report','Template','Draft','Review/send'],'Add a CSV attachment in memory. Locally learn smtplib.SMTP_SSL with a sandbox mailbox; no actual send in the lab.','What must you verify before sending automated mail?',['Recipient authorization and content','Only font color','The user’s password in logs','Nothing'],0,'Authorized recipients and appropriate content protect people and organizations.'),
L('Notification adapters and templates','Separate workflow logic from delivery channels.','Notifications can go to email, Slack, Teams, WhatsApp or another approved provider via official APIs. Define a message schema and adapter interface; keep formatting separate from transport. Respect consent, template and rate limits. Record a notification ID and delivery status for deduplication.',['Keep webhook tokens secret.','Use fake transports in tests.','Handle provider limits and unavailable channels without repeated spam.'],`class FakeNotifier:
    def __init__(self): self.sent = []
    def send(self, payload): self.sent.append(payload)
notifier = FakeNotifier()
notifier.send({"id":"msg-1","text":"Report ready"})
print(notifier.sent[0]["text"])`,'Report ready',['Event','Format','Adapter','Delivery log'],'Design email and webhook sender classes with the same send(payload) interface. Use only authorized webhooks.','Why separate transport from formatting?',['To swap providers and test reliably','To remove authorization','To spam faster','To eliminate errors'],0,'Adapters isolate provider-specific concerns.'),
L('Event-driven workflow and idempotent delivery','Prevent duplicate notifications when a provider retries.','Event systems usually provide at-least-once delivery; the same event may arrive again. A durable queue or outbox tracks pending work. A unique event ID and transaction ensure processing state is recorded. For external side effects, use a provider idempotency key or reconcile uncertain outcomes.',['Never assume exactly-once delivery across systems.','Persist processing state before acknowledgement where appropriate.','Use dead-letter queue for unrecoverable messages.'],`seen = set()
for event in ["evt1","evt2","evt1"]:
    if event in seen:
        print("skip", event)
        continue
    seen.add(event)
    print("queue", event)`,'queue evt1\nqueue evt2\nskip evt1',['Receive','Deduplicate','Queue','Acknowledge'],'Add SQLite unique constraints and statuses pending/sent/failed to the notification project.','What does at-least-once delivery imply?',['No duplicates ever','Duplicates are possible','Every message fails','No state needed'],1,'Retries can deliver the same logical event more than once.')]),
M('concurrency','Concurrency & job orchestration','ASY','#76e4cd','Advanced','Understand async I/O, threads, queues, scheduling and retry budgets.','https://docs.python.org/3/library/asyncio.html',[
L('Threads, processes and asyncio','Choose concurrency appropriate to the workload.','Threads may help blocking I/O; multiprocessing can handle CPU-intensive independent work at a cost of serialization and process overhead. asyncio cooperatively schedules coroutines when they await I/O. Bound concurrency to protect downstream APIs and memory. Python browser workers cannot start OS threads/processes in the same way as local Python, so examples run locally.',['Async is not automatic parallel CPU work.','Use thread or process pools rather than unlimited workers.','Await tasks and handle cancellation.'],`import asyncio
async def fetch(label):
    await asyncio.sleep(0.01)
    return label + " done"
async def main():
    print(await asyncio.gather(fetch("A"), fetch("B")))
asyncio.run(main())`,"['A done', 'B done']",['Create coroutines','Await I/O','Gather','Results'],'Run locally; add asyncio.Semaphore(2) to bound concurrent jobs.','Which technique is suitable for many cooperative I/O tasks?',['asyncio','A nested CPU loop','SQL UPDATE','No timeout'],0,'asyncio coordinates concurrent awaitable I/O without blocking the event loop.','local'),
L('Queues, workers and job state','Design retries without losing or endlessly repeating jobs.','A producer puts work into a queue; workers consume and acknowledge it after success. For robust distributed jobs use a broker and worker framework such as Celery or RQ; local queues are for demonstration only. Define a job ID, status, retry budget, timeout and dead-letter behavior.',['Track queued/running/succeeded/failed.','Use idempotent workers and acknowledge only after success.','Limit retries and make failed tasks inspectable.'],`from collections import deque
jobs = deque([{"id":"1","tries":0},{"id":"2","tries":0}])
while jobs:
    job = jobs.popleft()
    if job["id"] == "1" and job["tries"] == 0:
        job["tries"] += 1
        jobs.append(job)
        print("retry", job["id"])
    else:
        print("done", job["id"])`,'retry 1\ndone 2\ndone 1',['Enqueue','Claim','Retry','Complete'],'Add a max attempts value and dead-letter list; then study Celery/RQ docs.','When should a worker acknowledge a job?',['Before validating work','After successful durable processing','As soon as queue starts','Never'],1,'Acknowledging too early risks lost work.'),
L('Backoff, timeouts and circuit breakers','Prevent a failing dependency from causing cascading failures.','Retries are useful for transient failures but can amplify load. Set timeout and bounded retries, apply backoff with jitter, and respect rate-limit headers. A circuit breaker opens after repeated failures, temporarily rejects new work, and later tests recovery. For non-idempotent mutations reconcile the outcome instead of blindly repeating.',['Separate timeout, retry and circuit policies.','Use jitter to avoid synchronized retries.','Expose degraded state in logs and monitoring.'],`statuses = [503, 503, 503, 200]
failures = 0
for status in statuses:
    if failures >= 3:
        print("circuit open")
        break
    if status >= 500:
        failures += 1
        print("fail", failures)
    else:
        print("success")`,'fail 1\nfail 2\nfail 3\ncircuit open',['Call','Count failures','Open circuit','Recovery later'],'Add a half-open probe after a cooldown and test transient versus permanent errors.','What does an open circuit do?',['Sends more requests','Temporarily avoids calls to a failing dependency','Deletes the database','Ignores status'],1,'It prevents excessive repeated requests during outages.')]),
M('production','Production automation & DevOps','OPS','#f4c578','Advanced','Ship maintainable automations using pytest, CI, Docker, secrets and operational runbooks.','https://docs.github.com/en/actions',[
L('Pytest, fixtures and mocking','Write maintainable automated regression tests.','pytest discovers test_ functions and uses plain assertions. Fixtures set up reusable test data and clean up resources. Parametrization runs multiple cases without repeating test code; mock external services to make tests deterministic. Run pytest locally after installing it, and use the test suite in CI.',['Cover edge cases and error paths, not only the happy path.','Use tmp_path for isolated file tests.','Run tests after each change, then test authorized integrations separately.'],`# Save as test_normalize.py; run: python -m pytest -q
def normalize(s):
    return s.strip().lower()
def test_normalize():
    assert normalize(" A ") == "a"
    assert normalize("") == ""
# Standalone demonstration:
if __name__ == "__main__":
    test_normalize()
    print("tests passed")`,'tests passed',['Fixture','Arrange','Assert','Report'],'Install pytest, add a parametrized test for invalid/empty/uppercase inputs and run it in CI.','Why mock external APIs in tests?',['To make failures reproducible without live calls','To hide all bugs','To remove assertions','To store passwords'],0,'Mocks isolate code and let tests simulate failure states.'),
L('Docker, CI/CD and reproducible builds','Understand the path from a commit to a verified release.','A container image packages code and runtime dependencies; a container is a running instance. Use a small trusted base, lock dependencies, avoid copying secrets and run as a non-root user when possible. A CI workflow should run tests before deployment. Use a static site for static content; a Python backend needs a suitable web or worker service.',['Build and test the same version you deploy.','Use .dockerignore and environment-based configuration.','Verify health, logs and smoke test after release; retain rollback plan.'],`# Local release smoke test (standard library)
build = {"tests":"passed", "secrets":"configured", "health":200}
ready = build["tests"] == "passed" and build["health"] == 200
print("release ready" if ready else "blocked")`,'release ready',['Commit','Test/build','Deploy','Verify'],'Create a minimal Dockerfile locally using python:3.12-slim, copy requirements and app, and run a non-root process. Add a GitHub Actions workflow that runs python -m pytest.','What should happen before production deploy?',['Only change labels','Run tests and verify configuration','Commit secrets','Skip validation'],1,'Tested artifacts and configuration reduce preventable failures.'),
L('Monitoring, security and handoff','Keep automations maintainable after deployment.','Production readiness means knowing what is happening, limiting privileges, and making recovery possible. Define metrics for failures, latency, backlog and throughput. Use structured logs with correlation IDs; trim unnecessary personal data. Rotate leaked secrets, review dependencies and document runbooks with symptoms, safe checks and rollback steps.',['Measure error rate and duration.','Separate alerts from noisy logs and avoid secret leakage.','Document owners, service limits, restart and safe replay.'],`runs = [{"ok":True,"seconds":2},{"ok":False,"seconds":4},{"ok":True,"seconds":3}]
failure_rate = sum(not run["ok"] for run in runs) / len(runs)
print(f"Failure rate: {failure_rate:.0%}")
print("Max duration:", max(r["seconds"] for r in runs))`,'Failure rate: 33%\nMax duration: 4',['Collect metrics','Detect issue','Alert','Runbook'],'Write a runbook for a rate-limited workflow with recovery and safe replay steps.','Which metric suggests a queue is falling behind?',['Growing backlog','Number of code comments','Logo color','Tab count'],0,'A growing backlog indicates work arrives faster than it is processed.')])
];
const programs=[];
const P=(id,level,topic,title,prompt,hint,explanation,signature,body,sample,expected)=>{
  const indent=body.split('\n').map(line=>'    '+line).join('\n');
  programs.push({id,level,topic,title,prompt,hint,explanation,starter:signature+'\n    # TODO: implement the function\n    pass\n\n'+sample,solution:signature+'\n'+indent+'\n\n'+sample,expected});
};
// Beginner: explicit input variables keep the browser runner non-blocking.
P('sum','Beginner','Variables','Add two numbers','Return the sum of two numbers.','Use +.','Return a value so the caller can reuse it instead of always printing.','def add(a, b):','return a + b','print(add(12, 8))','20');
P('calc','Beginner','Arithmetic','Simple calculator','Return the result of a selected operation; reject division by zero.','Use if/elif and raise.','A function selects the requested operator and validates division.','def calculate(a, b, op):',`if op == "+":
    return a + b
if op == "-":
    return a - b
if op == "*":
    return a * b
if op == "/" and b != 0:
    return a / b
raise ValueError("invalid operation")`,'print(calculate(12, 4, "/"))','3.0');
P('odd','Beginner','Conditions','Even or odd','Return Even if n is divisible by 2; otherwise Odd.','The remainder operator is %.','Even numbers leave remainder zero when divided by 2.','def parity(n):','return "Even" if n % 2 == 0 else "Odd"','print(parity(17))','Odd');
P('largest','Beginner','Conditions','Largest of three','Return the greatest of three values without sorting.','Compare values or use max.','Python max accepts multiple arguments and handles equal values.','def largest(a,b,c):','return max(a,b,c)','print(largest(12,25,18))','25');
P('leap','Beginner','Conditions','Leap year','Return whether a year is a leap year using Gregorian rules.','Divisible by 4, except centuries unless divisible by 400.','Combine Boolean conditions with parentheses to reflect the exception.','def is_leap(year):','return year % 400 == 0 or (year % 4 == 0 and year % 100 != 0)','print(is_leap(2000), is_leap(1900), is_leap(2024))','True False True');
P('factorial','Beginner','Loops','Factorial','Compute n! for a nonnegative integer.','Accumulate a product from 1 through n.','0! equals 1; reject negative values.','def factorial(n):',`if n < 0:
    raise ValueError("n must be nonnegative")
result = 1
for k in range(1, n+1):
    result *= k
return result`,'print(factorial(5))','120');
P('fib','Beginner','Loops','Fibonacci series','Return the first n Fibonacci numbers, starting with 0 and 1.','Update two variables simultaneously.','Each new term is the sum of the previous two; list append preserves order.','def fib(n):',`a,b = 0,1
out = []
for _ in range(n):
    out.append(a)
    a,b = b,a+b
return out`,'print(fib(7))','[0, 1, 1, 2, 3, 5, 8]');
P('prime','Beginner','Loops','Prime number','Return True for integer primes.','Test divisors only up to the square root.','If n has a factor larger than sqrt(n), it also has a smaller factor.','def is_prime(n):',`if n < 2:
    return False
d = 2
while d*d <= n:
    if n % d == 0:
        return False
    d += 1
return True`,'print(is_prime(29), is_prime(21))','True False');
P('armstrong','Beginner','Numbers','Armstrong number','Check whether a nonnegative integer equals the sum of its digits each raised to the digit count.','Convert to text and use sum().','Use each digit as an integer and power it by the number of digits.','def armstrong(n):',`if n < 0:
    return False
digits = str(n)
return sum(int(d) ** len(digits) for d in digits) == n`,'print(armstrong(153), armstrong(123))','True False');
P('palindrome','Beginner','Strings','Palindrome checker','Ignore spaces and case and test whether text reads the same backward.','Normalize and compare to slicing [::-1].','A reversed slice returns a new string; filter non-alphanumeric characters.','def palindrome(text):',`clean = "".join(ch.lower() for ch in text if ch.isalnum())
return clean == clean[::-1]`,'print(palindrome("Never odd or even"))','True');
P('vowels','Beginner','Strings','Count vowels','Count the vowels in a string ignoring case.','Check membership in a set or string.','A Boolean can be summed as 1 or 0; use normalized characters.','def vowels(text):','return sum(ch.lower() in "aeiou" for ch in text)','print(vowels("Automation"))','6');
P('pattern','Beginner','Loops','Star pyramid','Return an increasing star pattern as lines.','Repeat "*" and join with newline.','Build rows with range and join them rather than printing inside the function.','def pyramid(n):','return "\\n".join("*"*i for i in range(1,n+1))','print(pyramid(4))','*\n**\n***\n****');
P('table','Beginner','Loops','Multiplication table','Return the first five multiples of n.','Use range(1,6).','A comprehension is concise for a direct transformation.','def table(n):','return [n*i for i in range(1,6)]','print(table(7))','[7, 14, 21, 28, 35]');
P('digits','Beginner','Numbers','Sum of digits','Return the sum of the digits of an integer, ignoring sign.','Use abs and iterate over str.','Convert each digit to an integer before adding.','def digit_sum(n):','return sum(int(d) for d in str(abs(n)))','print(digit_sum(-4321))','10');
P('reverse','Beginner','Strings','Reverse a string','Return a new string in reverse order.','Use an extended slice with step -1.','Strings are immutable; slicing creates a new value.','def reverse(s):','return s[::-1]','print(reverse("Python"))','nohtyP');
// Intermediate: collections, algorithms, OOP, errors.
P('freq','Intermediate','Dictionaries','Character frequency','Count occurrences of each character.','Use dict.get or Counter.','Update a dictionary once per input character; average O(n) time.','def frequency(text):',`counts = {}
for char in text:
    counts[char] = counts.get(char,0)+1
return counts`,'print(frequency("banana"))',"{'b': 1, 'a': 3, 'n': 2}");
P('unique','Intermediate','Sets','Deduplicate preserving order','Keep the first occurrence of each element.','Store seen values in a set.','The set supplies fast membership; the result list retains original order.','def unique(items):',`seen = set()
out = []
for item in items:
    if item not in seen:
        out.append(item)
        seen.add(item)
return out`,'print(unique([1,2,1,3,2]))','[1, 2, 3]');
P('anagram','Intermediate','Strings','Anagram check','Return True if two lowercase-normalized words have the same character counts.','Counter compares multiplicities.','Sorting or frequency counting both work; Counter avoids sorting.','def anagram(a,b):',`from collections import Counter
return Counter(a.lower()) == Counter(b.lower())`,'print(anagram("Listen","Silent"))','True');
P('second','Intermediate','Lists','Second largest unique number','Return the second-largest distinct item.','Remove duplicates before sorting.','Validate that at least two distinct values exist.','def second_largest(items):',`values = sorted(set(items))
if len(values) < 2:
    raise ValueError("need two distinct values")
return values[-2]`,'print(second_largest([3,5,5,4,1]))','4');
P('binary','Intermediate','Searching','Binary search','Return the index of target in a sorted list, else -1.','Keep low and high boundaries.','Each comparison halves the search interval; O(log n).','def binary_search(items,target):',`lo, hi = 0,len(items)-1
while lo <= hi:
    mid = (lo+hi)//2
    if items[mid] == target: return mid
    if items[mid] < target: lo = mid+1
    else: hi = mid-1
return -1`,'print(binary_search([2,4,8,10,16],10))','3');
P('sort','Intermediate','Sorting','Sort records by priority','Return job names in descending priority order.','Use sorted(..., key=..., reverse=True).','Sorting by a field avoids mutating the original list.','def prioritize(jobs):','return [j["name"] for j in sorted(jobs,key=lambda j:j["priority"],reverse=True)]','print(prioritize([{"name":"B","priority":2},{"name":"A","priority":3}]))',"['A', 'B']");
P('stack','Intermediate','Stacks','Balanced brackets','Return whether parentheses, brackets and braces are balanced.','Push openers and pop when matching closers arrive.','A stack records pending openers; any mismatch or leftovers means invalid.','def balanced(text):',`stack = []
pairs = {")":"(", "]":"[", "}":"{"}
for char in text:
    if char in pairs.values(): stack.append(char)
    elif char in pairs:
        if not stack or stack.pop() != pairs[char]: return False
return not stack`,'print(balanced("([])"), balanced("([)]"))','True False');
P('queue','Intermediate','Queues','FIFO task queue','Process task names in first-in-first-out order.','Use collections.deque and popleft.','Deque removes from the left in constant time, unlike list.pop(0).','def process(tasks):',`from collections import deque
queue = deque(tasks)
result = []
while queue:
    result.append(queue.popleft())
return result`,'print(process(["fetch","clean","report"]))',"['fetch', 'clean', 'report']");
P('gcd','Intermediate','Algorithms','Greatest common divisor','Compute the GCD using Euclid’s algorithm.','Repeated remainder until b becomes zero.','The GCD is invariant when replacing a,b with b,a%b.','def gcd(a,b):',`a,b = abs(a),abs(b)
while b:
    a,b = b,a%b
return a`,'print(gcd(48,18))','6');
P('two-sum','Intermediate','Hash maps','Two sum indices','Return indices of two distinct numbers that sum to a target.','Look up needed complement before storing current value.','A dict maps values to earlier indices in average O(n) time.','def two_sum(nums,target):',`seen = {}
for i,n in enumerate(nums):
    if target-n in seen:
        return [seen[target-n],i]
    seen[n] = i
return []`,'print(two_sum([2,7,11,15],9))','[0, 1]');
P('merge','Intermediate','Dictionaries','Merge inventories','Sum counts for overlapping keys across dictionaries.','Copy the first dict before updating.','Use dict.get to handle new keys; avoid mutating the caller.','def merge(a,b):',`out = a.copy()
for item,count in b.items():
    out[item] = out.get(item,0)+count
return out`,'print(merge({"A":2,"B":1},{"A":3,"C":4}))',"{'A': 5, 'B': 1, 'C': 4}");
P('parse-int','Intermediate','Exceptions','Safe string conversion','Convert each valid string to int, skipping invalid text.','Catch ValueError narrowly.','Invalid values are data errors; handle specific exception types.','def parse_numbers(items):',`out = []
for item in items:
    try: out.append(int(item))
    except ValueError: continue
return out`,'print(parse_numbers(["4","oops","-2"]))','[4, -2]');
P('object','Intermediate','OOP','Task class state','Create a Task class and mark one task complete.','Store name and done in __init__.','Classes model state across methods; each instance owns its fields.','def task_demo():',`class Task:
    def __init__(self,name):
        self.name=name
        self.done=False
    def complete(self):
        self.done=True
task=Task("report")
task.complete()
return task.name,task.done`,'print(task_demo())',"('report', True)");
P('recursive','Intermediate','Recursion','Recursive sum','Return the sum from 1 to n recursively for nonnegative n.','Base case n == 0.','Recursion must make progress toward a base case; use iteration for large n.','def recursive_sum(n):',`if n < 0: raise ValueError("nonnegative only")
if n == 0: return 0
return n + recursive_sum(n-1)`,'print(recursive_sum(6))','21');
P('matrix','Intermediate','Lists','Transpose a matrix','Return rows and columns swapped for a rectangular matrix.','zip(*matrix) combines columns.','Unpacking supplies rows to zip; convert tuples to lists.','def transpose(matrix):','return [list(row) for row in zip(*matrix)]','print(transpose([[1,2,3],[4,5,6]]))','[[1, 4], [2, 5], [3, 6]]');
// Advanced language and interview algorithms.
P('generator','Advanced','Generators','Lazy batches','Yield consecutive chunks of size n from a list; reject invalid size.','Use range(0,len(items),n) and yield slices.','A generator yields one batch at a time, avoiding an extra full collection.','def batches(items,n):',`if n <= 0: raise ValueError("positive batch size required")
for start in range(0,len(items),n):
    yield items[start:start+n]`,'print(list(batches([1,2,3,4,5],2)))','[[1, 2], [3, 4], [5]]');
P('decorator','Advanced','Decorators','Count calls','Create a decorator that counts invocations of a function.','Use a closure with nonlocal and functools.wraps.','The wrapper retains a private counter across calls and preserves metadata.','def demo():',`from functools import wraps
def count_calls(fn):
    count=0
    @wraps(fn)
    def wrapped(*args,**kwargs):
        nonlocal count
        count += 1
        return fn(*args,**kwargs),count
    return wrapped
@count_calls
def add(a,b): return a+b
return add(1,2),add(3,4)`,'print(demo())','((3, 1), (7, 2))');
P('context','Advanced','Context managers','Resource cleanup','Use a context manager to append start, work and cleanup entries.','Use contextlib.contextmanager and finally.','finally guarantees cleanup even if work raises.','def run():',`from contextlib import contextmanager
log=[]
@contextmanager
def session():
    log.append("start")
    try: yield
    finally: log.append("cleanup")
with session(): log.append("work")
return log`,'print(run())',"['start', 'work', 'cleanup']");
P('dataclass','Advanced','Dataclasses','Typed report record','Create an immutable dataclass for a report name and record count.','Use @dataclass(frozen=True).','Dataclasses provide generated initialization; frozen prevents normal reassignment.','def report():',`from dataclasses import dataclass
@dataclass(frozen=True)
class Report:
    name: str
    count: int
record=Report("daily",4)
return record.name,record.count`,'print(report())',"('daily', 4)");
P('heap','Advanced','Heaps','Top K values','Return the k largest values sorted descending.','Use heapq.nlargest.','A heap can avoid sorting an entire large list when k is small.','def top_k(items,k):',`import heapq
return heapq.nlargest(k,items)`,'print(top_k([9,2,7,1,8],3))','[9, 8, 7]');
P('window','Advanced','Sliding window','Max fixed-window sum','Return the largest sum of any k consecutive elements.','Subtract outgoing and add incoming element.','Sliding a window turns repeated sums into O(n) work.','def max_window(nums,k):',`if not 1 <= k <= len(nums): raise ValueError("invalid k")
current=sum(nums[:k])
best=current
for i in range(k,len(nums)):
    current += nums[i] - nums[i-k]
    best=max(best,current)
return best`,'print(max_window([1,4,2,10,3],2))','13');
P('prefix','Advanced','Prefix sums','Range sum queries','Return the inclusive range sum using prefix sums.','Prefix[0] = 0, then cumulative sums.','Preprocessing O(n) permits O(1) queries with index subtraction.','def range_sum(nums,l,r):',`prefix=[0]
for n in nums: prefix.append(prefix[-1]+n)
return prefix[r+1]-prefix[l]`,'print(range_sum([2,4,6,8],1,3))','18');
P('memo','Advanced','Dynamic programming','Memoized Fibonacci','Return Fibonacci(n) using cached recursion.','Use functools.lru_cache and base cases.','Caching repeated subproblems changes exponential recursion to linear distinct states.','def fib_cached(n):',`from functools import lru_cache
@lru_cache(maxsize=None)
def fib(k):
    if k < 2: return k
    return fib(k-1)+fib(k-2)
return fib(n)`,'print(fib_cached(20))','6765');
P('merge-sort','Advanced','Sorting','Merge sort','Return a sorted list without modifying the input.','Recursively sort halves and merge with two pointers.','Merge sort uses O(n log n) time and O(n) extra storage.','def merge_sort(items):',`if len(items)<=1: return items[:]
mid=len(items)//2
left,right=merge_sort(items[:mid]),merge_sort(items[mid:])
i=j=0
out=[]
while i<len(left) and j<len(right):
    if left[i]<=right[j]: out.append(left[i]);i+=1
    else: out.append(right[j]);j+=1
return out+left[i:]+right[j:]`,'print(merge_sort([5,3,8,2,2]))','[2, 2, 3, 5, 8]');
P('bfs','Advanced','Graphs','Breadth-first traversal','Visit graph nodes by increasing distance from a starting node.','Use deque and mark visited when enqueued.','BFS visits each vertex and edge in O(V+E) with adjacency lists.','def bfs(graph,start):',`from collections import deque
queue=deque([start]); seen={start}; out=[]
while queue:
    node=queue.popleft();out.append(node)
    for nxt in graph.get(node,[]):
        if nxt not in seen:
            seen.add(nxt);queue.append(nxt)
return out`,'print(bfs({"a":["b","c"],"b":["d"],"c":["d"]},"a"))',"['a', 'b', 'c', 'd']");
P('regex-id','Advanced','Regex','Extract structured IDs','Extract all task IDs matching T followed by digits.','Use re.findall with a word boundary.','A regex captures consistent token patterns; prefer parsing for nested data.','def extract(text):',`import re
return re.findall(r"\\bT[0-9]+\\b",text)`,'print(extract("Job T12 failed, T2 ok, XT9 ignored"))',"['T12', 'T2']");
P('group','Advanced','Aggregation','Group records by category','Sum amounts for each category using a defaultdict.','defaultdict(int) provides 0.','One pass is sufficient; return a normal dict for consumers.','def totals(rows):',`from collections import defaultdict
out=defaultdict(int)
for row in rows: out[row["category"]] += row["amount"]
return dict(out)`,'print(totals([{"category":"A","amount":2},{"category":"A","amount":5},{"category":"B","amount":4}]))',"{'A': 7, 'B': 4}");
P('lru','Advanced','Caching','Cache repeat calculations','Use lru_cache and report actual evaluations.','Inspect cache_info().hits.','A cache avoids recomputation for identical hashable inputs; invalidate stale data when needed.','def demo():',`from functools import lru_cache
@lru_cache(maxsize=8)
def square(n): return n*n
square(3);square(3);square(4)
return square.cache_info().hits,square.cache_info().misses`,'print(demo())','(1, 2)');
P('validate','Advanced','Validation','Validate a structured record','Reject non-dict, missing id and non-integer count.','Use isinstance and type(count) is int.','Validate boundary data before business logic; bool is a subclass of int.','def valid(record):','return isinstance(record,dict) and bool(record.get("id")) and type(record.get("count")) is int','print(valid({"id":"a","count":1}),valid({"id":"a","count":True}))','True False');
P('pipeline','Advanced','Composition','Composable data pipeline','Apply a sequence of transformation functions to a value.','Pass result from one stage to the next.','Composition keeps stages independent and easy to test.','def pipeline(value,steps):',`for step in steps: value=step(value)
return value`,'print(pipeline("  REPORT ",[str.strip,str.lower]))','report');
// Automation-oriented real-world exercises using local/synthetic fixtures.
P('csv-total','Automation','CSV','CSV sales summary','Read CSV text and return total of valid amounts.','csv.DictReader and int conversion.','Use a real CSV parser, validate numeric fields, and avoid naive split for quoted records.','def total_csv(text):',`import csv,io
total=0
for row in csv.DictReader(io.StringIO(text)):
    try: total += int(row["amount"])
    except (ValueError,TypeError): continue
return total`,'print(total_csv("id,amount\\n1,40\\n2,bad\\n3,60"))','100');
P('json-normal','Automation','JSON','Normalize API payload','Parse JSON text and extract valid IDs from an array.','Use json.loads, not eval.','JSON decoding and schema validation are distinct steps.','def normalize(raw):',`import json
records=json.loads(raw)
if not isinstance(records,list): raise ValueError("list required")
return [r["id"].strip() for r in records if isinstance(r,dict) and isinstance(r.get("id"),str) and r["id"].strip()]`,'print(normalize(\'[{"id":" A "},{"id":""},{"id":"B"}]\'))',"['A', 'B']");
P('logs','Automation','Regex / logs','Log failure counter','Count HTTP 5xx status values in a log string.','Extract status= followed by three digits.','Filter a parsed integer rather than searching for loose substrings.','def failures(log):',`import re
statuses=[int(x) for x in re.findall(r"status=([0-9]{3})\\b",log)]
return sum(500<=x<600 for x in statuses)`,'print(failures("status=200 status=503 status=500 status=429"))','2');
P('pagination','Automation','API','Cursor pagination','Collect pages using given simulated cursor map without revisiting cursors.','Keep a seen set and stop on None.','Cursor loops and unbounded pages can make automation hang; validate and cap real calls.','def collect(pages):',`cursor="start";seen=set();out=[]
while cursor is not None and cursor not in seen:
    seen.add(cursor)
    data,cursor=pages[cursor]
    out.extend(data)
return out`,'print(collect({"start":([1,2],"p2"),"p2":([3],None)}))','[1, 2, 3]');
P('retries','Automation','HTTP','Retry policy','Return how many attempts are needed before success or a permanent failure.','Retry 429 and 5xx only, bounded by max_attempts.','A status policy must distinguish transient from permanent failures.','def attempt(statuses,max_attempts):',`count=0
for status in statuses[:max_attempts]:
    count+=1
    if 200<=status<300 or (status!=429 and not 500<=status<600): break
return count`,'print(attempt([503,429,200],4),attempt([400,200],4))','3 1');
P('webhook','Automation','Idempotency','Webhook duplicate guard','Return the event IDs processed once, preserving delivery order.','Use a set of seen IDs.','Real workflows need a persistent unique ID and transactional state.','def process_events(events):',`seen=set();out=[]
for event in events:
    if event not in seen:
        seen.add(event);out.append(event)
return out`,'print(process_events(["evt-1","evt-2","evt-1"]))',"['evt-1', 'evt-2']");
P('sqlite','Automation','SQL','SQLite task counts','Store statuses in an in-memory SQLite DB and count completed tasks safely.','Use placeholders and COUNT(*).','Parameter binding separates data from query syntax.','def completed(statuses):',`import sqlite3
db=sqlite3.connect(":memory:")
try:
    db.execute("CREATE TABLE tasks(status TEXT)")
    db.executemany("INSERT INTO tasks VALUES (?)",[(x,) for x in statuses])
    return db.execute("SELECT COUNT(*) FROM tasks WHERE status=?",("done",)).fetchone()[0]
finally:
    db.close()`,'print(completed(["done","queued","done"]))','2');
P('file-hash','Automation','Files','Duplicate content hash','Return True when two synthetic byte strings have identical SHA-256 digests.','Use hashlib.sha256.','Hashing helps identify content, though file decisions should also be reviewed.','def same_content(a,b):',`import hashlib
return hashlib.sha256(a).digest()==hashlib.sha256(b).digest()`,'print(same_content(b"report",b"report"),same_content(b"a",b"b"))','True False');
P('file-sort','Automation','Files','Dry-run file organizer','Return proposed filename to folder mappings by suffix; do not move files.','Use pathlib.PurePath.suffix.','Dry run creates an inspectable plan before any file mutations.','def plan(files):',`from pathlib import PurePath
return {name:(PurePath(name).suffix.lower().lstrip(".") or "other") for name in files}`,'print(plan(["demo.CSV","report.txt","README"]))',"{'demo.CSV': 'csv', 'report.txt': 'txt', 'README': 'other'}");
P('timezone','Automation','Scheduling','Convert UTC to India time','Convert a sample aware UTC datetime to IST.','Use timezone(timedelta(hours=5, minutes=30)).','Always keep explicit timezone information in schedules.','def india_time(hour,minute):',`from datetime import datetime,timezone,timedelta
stamp=datetime(2026,1,1,hour,minute,tzinfo=timezone.utc)
return stamp.astimezone(timezone(timedelta(hours=5,minutes=30))).strftime("%H:%M")`,'print(india_time(4,0))','09:30');
P('notify','Automation','Notifications','Build a notification payload','Create a JSON-ready message only after validation.','Return a dictionary with id, text and approved.','Separate creating a draft from actually sending; make approval explicit.','def draft(event_id,count):',`if not event_id or type(count) is not int or count<0: raise ValueError("invalid event")
return {"id":event_id,"text":f"Processed {count} records","approved":False}`,'print(draft("r1",3))',"{'id': 'r1', 'text': 'Processed 3 records', 'approved': False}");
P('hmac','Automation','Security','Webhook integrity check','Generate an HMAC for synthetic data and verify a supplied signature.','Use hmac.new and compare_digest.','Use the provider-specific signing rules in real integrations.','def verify(body,signature):',`import hmac,hashlib
expected=hmac.new(b"demo",body,hashlib.sha256).hexdigest()
return hmac.compare_digest(signature,expected)`,'import hmac,hashlib\nbody=b"sample"\nsig=hmac.new(b"demo",body,hashlib.sha256).hexdigest()\nprint(verify(body,sig),verify(b"changed",sig))','True False');
P('metrics','Automation','Monitoring','Workflow health metrics','Return success percentage and mean duration from run records.','Handle empty input explicitly.','Metrics describe operational health without logging confidential record contents.','def metrics(runs):',`if not runs: return (0.0,0.0)
success=100*sum(r["ok"] for r in runs)/len(runs)
mean=sum(r["seconds"] for r in runs)/len(runs)
return round(success,1),round(mean,1)`,'print(metrics([{"ok":True,"seconds":2},{"ok":False,"seconds":4}]))','(50.0, 3.0)');
P('test-mock','Automation','Testing','Mock a temporary API failure','Mock two response statuses and return how many calls were needed.','Use unittest.mock.Mock and side_effect.','Mocked responses allow deterministic tests of retry behavior.','def mock_retry():',`from unittest.mock import Mock
get=Mock(side_effect=[503,200])
for _ in range(2):
    if get()==200: break
return get.call_count`,'print(mock_retry())','2');
P('ai-schema','Automation','AI validation','Validate AI classification output','Allow only known categories and count invalid responses.','Parse JSON and check category membership.','Structured model output is untrusted data; reject invalid schemas or route for review.','def accepted(outputs):',`import json
allowed={"billing","technical","other"}
result=[]
for raw in outputs:
    try:
        data=json.loads(raw)
        if isinstance(data,dict) and data.get("category") in allowed: result.append(data["category"])
    except (ValueError,TypeError): continue
return result`,'print(accepted([\'{"category":"billing"}\',\'{"category":"other"}\',\'{"category":"x"}\',\'bad\']))',"['billing', 'other']");
const interviews=[
['Python','Explain floor division and remainder.','Floor division // returns the floor of the mathematical quotient, including with negative operands; % is the corresponding remainder. For integers a == (a // b)*b + (a % b), with b nonzero.','Trace -7 // 3 and -7 % 3.'],
['Python','When is a generator preferable to a list?','When processing a large or unbounded stream lazily, because yield produces one value at a time and reduces additional memory. Iterators can be exhausted; create a new one when replay is needed.','Design a generator that yields valid CSV rows.'],
['Python','What is a decorator?','A callable that wraps or transforms another callable, often for reusable validation, tracing or timing. functools.wraps preserves metadata. Keep behavior explicit and test the wrapped function.','Write a decorator that logs starts and ends.'],
['Python','Why use context managers?','They encapsulate resource acquisition and cleanup using with, including cleanup on exceptions. Files, locks and database contexts are common examples.','Demonstrate with a temporary file.'],
['Python','What is composition versus inheritance?','Inheritance expresses an is-a relationship; composition builds behavior from collaborating objects and is often more flexible for interchangeable service adapters.','Explain an API client injected into a workflow.'],
['Python','What is a dataclass?','A class with generated methods based on annotated fields. It simplifies data records; type annotations alone do not validate values at runtime.','Show a frozen configuration record.'],
['Python','Explain str, bytes and encoding.','str represents Unicode text; bytes represent byte sequences. encode converts text to bytes and decode reverses it using a known encoding such as UTF-8.','Explain why webhook signatures use raw request bytes.'],
['DSA','Why choose a dictionary over a list for lookups?','A dictionary maps hashable keys to values with average constant-time lookup; scanning a list generally takes linear time. A dictionary costs extra memory.','Implement frequency counting.'],
['DSA','What is the complexity of binary search?','O(log n) comparisons for sorted random-access data because each step halves the candidate range. Iterative implementation uses O(1) auxiliary space.','Handle missing and duplicate values.'],
['DSA','What is a sliding window?','Maintain information for a contiguous subarray and update when the boundaries change. For a fixed-size sum, add the incoming value and subtract the outgoing one.','Find maximum sum of k consecutive numbers.'],
['DSA','What is memoization?','Cache results for repeated subproblems so each unique input is evaluated once. Trade memory for time and avoid caching side effects or stale data improperly.','Explain Fibonacci with an lru_cache.'],
['API & Flask','How do you handle pagination?','Follow provider cursor or link semantics, validate pages, track previously seen cursors, enforce a page limit and deduplicate by stable ID.','Simulate a repeated cursor and explain the stop condition.'],
['API & Flask','What is OAuth scope and refresh?','A scope restricts actions authorized by a token. A refresh token may obtain a new access token through the provider flow. Keep tokens secure and request least-privilege scopes.','Explain how a backend handles an expired token.'],
['API & Flask','How do you verify a webhook signature?','Use provider-documented signing scheme and raw body, compute expected HMAC with protected secret, compare digests safely and apply timestamp/replay checks when required.','Discuss duplicate delivery after signature verification.'],
['SQL & Data','How do you clean tabular data using pandas?','Inspect data types and columns, normalize values, convert types with explicit errors, quarantine rejected rows, deduplicate by stable IDs and test aggregates before export.','Explain how missing values differ from legitimate zeros.'],
['SQL & Data','What is openpyxl used for?','Read/write Excel XLSX files, worksheets, cells, styles and formulas. It does not calculate formulas itself. Avoid overwriting the only source copy.','Describe a recurring spreadsheet report.'],
['Automation','How do you design a safe file automation?','Generate a dry-run plan, check input and destination paths, handle collisions, copy to staging, validate output and document rollback. Do not delete without explicit authorization.','Show how pathlib and shutil work together.'],
['Automation','What is the difference between API and browser automation?','APIs use explicit service contracts and are usually more stable; browser automation interacts with UI when supported APIs are absent or for testing. Both require authorization, validation and boundaries.','Choose one for a repetitive report task.'],
['Automation','What makes a Playwright locator reliable?','Choose stable semantic roles, accessible names or test IDs, use automatic waiting and verify final conditions. Avoid absolute positions and arbitrary sleeps.','Explain how to test a form without external side effects.'],
['Automation','How do you prevent command injection?','Avoid shell interpolation of input, use a vetted executable and argument list with shell=False, validate options, set a timeout and restrict privileges.','Show a safe subprocess.run call.'],
['Automation','Threading, multiprocessing or asyncio?','Threads can help blocking I/O, processes can parallelize CPU-heavy independent work with overhead, and asyncio schedules cooperative I/O coroutines. Match strategy to workload and bound concurrency.','Explain an API fetcher with concurrency limits.'],
['Automation','What is a circuit breaker?','After repeated failures, temporarily stop calls to a dependency, then probe recovery. This reduces cascading failures and complements timeout and retry limits.','Describe closed, open and half-open.'],
['Automation','How would you build a reliable file-to-email workflow?','Validate the input file, generate a report safely, create an authorized message, deduplicate notification IDs, handle provider responses and log run metadata. Use a dry-run and review gate.','Walk through failure and retry paths.'],
['Testing & Git','How does Docker improve deployment?','An image packages runtime and dependencies for repeatable execution. Pin versions, do not include secrets, minimize permissions and use health/smoke checks.','Explain difference between image and container.'],
['Testing & Git','How do you use pytest fixtures and parametrization?','Fixtures supply controlled test inputs and cleanup; parametrization runs the same behavior against multiple cases. They improve coverage and reduce duplication.','Design invalid input and timeout cases.'],
['Testing & Git','What should a remote engineer include in a runbook?','Service owner, prerequisites, metrics, symptoms, safe diagnosis, recovery, escalation, rollback and verification. Keep credentials out of the runbook.','Describe steps for a repeated 429 failure.'],
['AI & Design','What is a dead-letter queue and replay?','A dead-letter queue keeps messages that fail after retry policy; a safe replay checks the root cause, idempotency and authorization before processing again.','Design a replay review checklist.'],
['AI & Design','How do you validate structured LLM responses?','Check JSON format, required fields, types, allowed values and limits. Use a separate review path for uncertain or high-impact outputs, and evaluate using labeled fixtures.','Write an allowlist validator for a category.']
].map(([category,q,answer,practice])=>({category,q,answer,practice}));
const projects=[
{id:'file-pipeline',title:'Safe file intake & backup',stack:'Python · pathlib · argparse',duration:'2–3 days',problem:'Automate organizing incoming files into a staging directory without overwriting originals; show the plan before copying.',steps:['Define allowed suffixes and collision policy','Build a dry-run CLI with explicit input/output paths','Copy approved files to staging and calculate SHA-256','Validate output counts and record failures','Add temporary-directory tests and a runbook','Record a 90-second demonstration using synthetic files'],deliverable:'Git repository with documented CLI, safe test fixtures and recovery procedure.'},
{id:'excel-report',title:'Scheduled Excel report',stack:'pandas · openpyxl · CSV',duration:'3–4 days',problem:'Convert a daily synthetic order CSV into a clean Excel summary and an error report.',steps:['Define schema and rejection rules','Load and validate with pandas, deduplicate stable IDs','Aggregate records and generate XLSX using openpyxl','Write dated files without overwriting source data','Add a dry-run notification draft and structured logs','Test bad rows, duplicates, and totals'],deliverable:'Working local report generator with synthetic dataset, XLSX sample, tests and clear installation instructions.'},
{id:'browser-rpa',title:'Browser form QA automation',stack:'Playwright · pytest · HTML fixture',duration:'3–4 days',problem:'Build an authorized browser automation flow against a local test application with validation and recovery.',steps:['Create a synthetic local form and data fixture','Use stable role or test-ID locators','Validate expected confirmation and failure states','Avoid fixed sleeps; use assertions and timeouts','Add screenshot-on-failure with synthetic data only','Write setup, test output and limitations'],deliverable:'Repeatable Playwright tests for an owned demo page, no live third-party submissions.'},
{id:'resilient-api',title:'Resilient API ingestion pipeline',stack:'requests · SQLite · retry · logging',duration:'4–5 days',problem:'Fetch paginated authorized data using a test fixture, validate, deduplicate, and persist it safely.',steps:['Document input and output contract','Create fixture-based API client with pagination','Implement bounded retries, timeouts and cursor loop detection','Validate schema and persist with a unique key','Mock 429, 503, malformed data and duplicate responses','Document secret handling, run metrics and deployment plan'],deliverable:'Tested ingestion package and API simulation with documented retry behavior.'},
{id:'ops-queue',title:'Production job queue capstone',stack:'Python · queue · SQLite · pytest · CI',duration:'5–7 days',problem:'Build a queue-based automation worker handling duplicates, retry budgets and permanent failures.',steps:['Define job state machine and stable IDs','Implement persistence and retry policy','Create producer, worker and dead-letter handling','Add structured run logs and health metrics','Create tests, CI checks, and a Docker deployment design','Document safe replay and demonstrate with synthetic events'],deliverable:'Working locally testable worker pipeline, failure runbook and recorded demo.'}
];
const resources=[
['Python language reference','https://docs.python.org/3/reference/','Language semantics, expressions, data model and exceptions.','Python'],
['Python argparse','https://docs.python.org/3/library/argparse.html','Build a command-line interface with validation and generated help.','Automation'],
['Python subprocess','https://docs.python.org/3/library/subprocess.html','Run authorized local commands safely using argument lists and timeouts.','Automation'],
['Python regex','https://docs.python.org/3/library/re.html','Patterns, groups, matching and escaping.','Python'],
['pandas guides','https://pandas.pydata.org/docs/user_guide/','Tabular data cleaning, merging, aggregation and exports.','Office'],
['openpyxl','https://openpyxl.readthedocs.io/en/stable/','Read and write Excel workbook files.','Office'],
['Beautiful Soup','https://www.crummy.com/software/BeautifulSoup/bs4/doc/','Parse authorized HTML; selectors and extraction.','Web automation'],
['Playwright Python','https://playwright.dev/python/docs/intro','Browser testing and locator-based automation for authorized workflows.','Web automation'],
['Selenium documentation','https://www.selenium.dev/documentation/','WebDriver concepts for authorized UI automation.','Web automation'],
['pytest','https://docs.pytest.org/en/stable/','Fixtures, parametrization and repeatable tests.','Testing'],
['Python asyncio','https://docs.python.org/3/library/asyncio.html','Coroutines, task scheduling and async I/O.','Advanced'],
['Celery documentation','https://docs.celeryq.dev/en/stable/','Distributed task queues, retries and worker concepts.','Automation'],
['Docker documentation','https://docs.docker.com/','Container images, builds and deployment principles.','Deployment'],
['GitHub Actions','https://docs.github.com/en/actions','Automated CI workflows, secrets and test pipelines.','Git'],
['Python email.message','https://docs.python.org/3/library/email.message.html','Compose email messages and attachments.','Automation']
].map(([title,url,description,category])=>({title,url,description,category}));
const skillGroups=[
{title:'Python programming foundation',description:'Build language confidence and solve small programs independently.',ids:['syntax','python','structures','oop','python-advanced','text'],outcome:'Write clean typed functions and explain complexity, errors, and design.'},
{title:'Data, file & office automation',description:'Automate business reports, cleaning and local file workflows safely.',ids:['data','database','os-automation','office'],outcome:'Deliver a tested CSV/XLSX pipeline and reproducible CLI.'},
{title:'API, backend & integration',description:'Connect systems with REST, Flask, pagination, OAuth and verified webhooks.',ids:['api','flask','api-advanced','messaging'],outcome:'Build a reliable authenticated integration with test fixtures and audit trail.'},
{title:'Web RPA & visual workflows',description:'Automate authorized browser tasks and design no-code/AI workflow branches.',ids:['web-automation','ai'],outcome:'Demonstrate a locator-based browser test and validated AI or n8n-style pipeline.'},
{title:'Workflow reliability',description:'Scheduling, queues, idempotency, monitoring, concurrency and recovery.',ids:['workflow','concurrency'],outcome:'Build a retryable worker with clear status and failure handling.'},
{title:'Quality, deployment & collaboration',description:'Testing, Git, secure release, CI/CD and remote project communication.',ids:['quality','git','production','remote'],outcome:'Ship a documented project with tests, runbook and honest evidence.'}
];
return {modules,programs,interviews,projects,resources,skillGroups};
})();
if(typeof module!=='undefined')module.exports=ACADEMY_EXPANSION;
