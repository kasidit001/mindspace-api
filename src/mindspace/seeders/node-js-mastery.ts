import type { SeedCourse } from "./types";

// Generated from authored concept files: every predict-the-output answer is what real Node printed,
// and every code lab was checked (reference solution passes, starter fails) before being written here.
const course: SeedCourse = {
  "slug": "node-js-mastery",
  "title": "Node.js Mastery",
  "descriptionEn": "From the event loop to production: Node.js architecture, async programming, streams, Express, authentication, security, queues, observability and scaling. Written for beginners to follow front to back and for working engineers to drill: predict-the-output puzzles checked against real Node, build-it-yourself labs, and quizzes that feed a daily spaced-repetition practice set.",
  "descriptionTh": "ตั้งแต่ event loop ไปจนถึง production: สถาปัตยกรรม Node.js, async, streams, Express, authentication, security, queue, observability และการ scale มือใหม่อ่านตามลำดับได้ คนทำงานจริงใช้ฝึกซ้ำได้ มีโจทย์ทายผลลัพธ์ที่ตรวจกับ Node จริง แล็บให้เขียนเอง และควิซที่เข้าตารางฝึกประจำวัน",
  "lessons": [
    {
      "slug": "node-01-node-js-architecture",
      "titleEn": "Node.js Architecture",
      "order": 1,
      "contentEn": "Node.js is a program that lets you run JavaScript outside the browser. It is built from a few cooperating pieces: the **V8** engine runs your JavaScript, **libuv** talks to the operating system (files, network, timers), and a thin layer of **C++ bindings** connects them to the built-in modules you `require` (`fs`, `http`, `crypto`).\n\n```text\nYour JS  →  Node core modules (fs, http, …)  →  C++ bindings  →  libuv / OpenSSL / zlib  →  OS\n                         ↑ V8 executes the JavaScript at the top\n```\n\nWhy it matters: when something is slow or stuck, knowing *which piece* owns the work tells you where to look. A tight JS loop blocks V8's thread. A slow disk read is libuv's problem and does not block JavaScript while it waits.\n\n**Remember:** Node is not a language and not a framework. It is a runtime: V8 + libuv + bindings + a standard library.\n",
      "labs": [
        {
          "id": "node-01-node-js-architecture-quiz",
          "kind": "quiz",
          "level": "beginner",
          "title": "Check: Node.js Architecture",
          "instructions": "Which part of Node.js is responsible for asynchronous file and network I/O with the operating system?",
          "starterCode": "",
          "options": [
            "V8",
            "libuv",
            "The npm registry",
            "The Express framework"
          ],
          "answerIndex": 1,
          "explanation": "libuv provides the event loop, the thread pool and the cross-platform I/O primitives. V8 only executes JavaScript; Express and npm are libraries on top."
        }
      ],
      "sectionEn": "Runtime Internals"
    },
    {
      "slug": "node-02-v8-engine",
      "titleEn": "V8 Engine",
      "order": 2,
      "contentEn": "V8 is Google's JavaScript engine, written in C++, also used by Chrome. It **parses** your source to an AST, an interpreter called **Ignition** runs it as bytecode, and the optimizing compiler **TurboFan** turns hot (frequently run) functions into machine code.\n\nPractical consequences you can act on:\n\n- **Keep object shapes stable.** V8 tracks \"hidden classes\". Creating objects with the same properties in the same order keeps property access fast. Adding properties later, or in different orders, can make code slower.\n- **Avoid changing a variable's type** in a hot function (number one call, string the next). Optimized code is deoptimized when its assumptions break.\n- **Memory is garbage collected.** V8 splits the heap into a young generation (cheap, frequent scavenges) and an old generation (rarer, more expensive mark-and-sweep). Memory you keep referencing is never freed.\n\nYou cannot control V8 directly, but flags such as `--max-old-space-size=4096` raise the old-generation limit when a process legitimately needs more memory.\n",
      "labs": [
        {
          "id": "node-02-v8-engine-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: V8 Engine",
          "instructions": "A function receives objects built as `{a, b}` in one place and `{b, a}` in another. What is the likely effect in V8?",
          "starterCode": "",
          "options": [
            "Nothing, key order never matters in JavaScript engines",
            "The objects get different hidden classes, so property access in that function can be slower",
            "V8 throws a TypeError at runtime",
            "The garbage collector runs more often but access speed is unchanged"
          ],
          "answerIndex": 1,
          "explanation": "V8 builds hidden classes from the order properties are added. Different orders produce different shapes, which defeats inline caching in code that sees both. It is a performance concern, not a correctness one."
        }
      ],
      "sectionEn": "Runtime Internals"
    },
    {
      "slug": "node-03-libuv",
      "titleEn": "Libuv",
      "order": 3,
      "contentEn": "libuv is the C library that gives Node its **event loop** and its asynchronous I/O. It hides the differences between operating systems (epoll on Linux, kqueue on macOS, IOCP on Windows).\n\nTwo kinds of work, handled differently:\n\n1. **Network I/O** (sockets, HTTP) uses the OS's non-blocking notification mechanism. No extra thread is needed per connection, which is how one Node process can hold tens of thousands of idle connections.\n2. **Some operations have no good non-blocking OS API**: most file system calls, DNS lookups with `dns.lookup`, and some crypto (`pbkdf2`, `scrypt`, `randomBytes`) and `zlib`. libuv runs these on a **thread pool** (4 threads by default, set with `UV_THREADPOOL_SIZE`).\n\nThis is why five simultaneous `crypto.pbkdf2` calls can take noticeably longer than four: the fifth waits for a free pool thread.\n",
      "labs": [
        {
          "id": "node-03-libuv-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Libuv",
          "instructions": "Why can one Node.js process handle thousands of idle network connections without a thread for each?",
          "starterCode": "",
          "options": [
            "Node creates a worker thread per connection but they are very cheap",
            "Sockets use the operating system's non-blocking event notification, and libuv's event loop reacts when one is ready",
            "V8 automatically parallelizes JavaScript across CPU cores",
            "Connections are queued and handled one at a time by the thread pool"
          ],
          "answerIndex": 1,
          "explanation": "The OS tells libuv which sockets are ready (epoll/kqueue/IOCP). The single event loop thread then runs the matching callbacks. The thread pool is for work such as file system calls and crypto, not for ordinary socket I/O."
        }
      ],
      "sectionEn": "Runtime Internals"
    },
    {
      "slug": "node-04-event-loop",
      "titleEn": "Event Loop",
      "order": 4,
      "contentEn": "The event loop is what lets Node do many things \"at once\" with one thread of JavaScript. Your code runs to the end of the current task. Then the loop picks the next ready callback (a finished timer, an arrived network packet, a completed file read) and runs it. It repeats until nothing is left to do.\n\nTwo rules to carry around:\n\n- **JavaScript never runs two things at the same moment** in one thread. A callback runs to completion.\n- **Callbacks wait their turn.** `setTimeout(fn, 0)` means \"as soon as possible *after* the current code and the microtasks finish\", not \"now\".\n\nBefore the loop gets to timers or I/O, Node empties the **microtask queues**: `process.nextTick` callbacks first, then promise callbacks (`.then`, `await` continuations).\n",
      "labs": [
        {
          "id": "node-04-event-loop-quiz",
          "kind": "quiz",
          "level": "beginner",
          "title": "Check: Event Loop",
          "instructions": "What does `setTimeout(fn, 0)` guarantee?",
          "starterCode": "",
          "options": [
            "fn runs immediately, before the next line of code",
            "fn runs later, after the current synchronous code and queued microtasks have finished",
            "fn runs on a separate thread in parallel",
            "fn runs exactly 0 ms after the call"
          ],
          "answerIndex": 1,
          "explanation": "The timer only makes the callback eligible. It still has to wait for the current call stack to empty and for the loop to reach the timers phase."
        },
        {
          "id": "node-04-event-loop-predict",
          "kind": "predict",
          "level": "beginner",
          "title": "Predict: Event Loop",
          "instructions": "What does this program print? Write each printed line on its own line, then check against what real Node printed.",
          "starterCode": "",
          "snippet": "console.log('A');\nsetTimeout(() => console.log('B'), 0);\nPromise.resolve().then(() => console.log('C'));\nprocess.nextTick(() => console.log('D'));\nconsole.log('E');",
          "expectedOutput": [
            "A",
            "E",
            "D",
            "C",
            "B"
          ],
          "explanation": "Synchronous code prints A and E first. Then the microtasks run: process.nextTick (D) before promise callbacks (C). The timer (B) waits for the timers phase of the loop, after the microtasks."
        }
      ],
      "sectionEn": "Runtime Internals"
    },
    {
      "slug": "node-05-event-loop-phases",
      "titleEn": "Event Loop Phases",
      "order": 5,
      "contentEn": "Each turn of the loop passes through ordered phases. Each phase has a queue of callbacks:\n\n1. **timers**: callbacks from `setTimeout` / `setInterval` whose time has come\n2. **pending callbacks**: some deferred system errors (e.g. TCP errors)\n3. **idle, prepare**: internal use\n4. **poll**: retrieves new I/O events and runs their callbacks; may wait here if nothing else is scheduled\n5. **check**: `setImmediate` callbacks\n6. **close callbacks**: e.g. `socket.on('close')`\n\nBetween every callback (since Node 11) the loop drains `process.nextTick` and then promise microtasks.\n\nA classic puzzle: from the **main module**, `setTimeout(..., 0)` versus `setImmediate` can run in either order, because it depends on how long the process took to start. But **inside an I/O callback**, `setImmediate` always runs first, because after the poll phase comes the check phase, and timers only run on the next turn.\n",
      "labs": [
        {
          "id": "node-05-event-loop-phases-quiz",
          "kind": "quiz",
          "level": "advanced",
          "title": "Check: Event Loop Phases",
          "instructions": "Inside a file-read callback, you schedule both `setTimeout(f, 0)` and `setImmediate(g)`. Which runs first?",
          "starterCode": "",
          "options": [
            "f, because timers come before everything",
            "g, because the check phase follows the poll phase the callback ran in",
            "It is random on every run",
            "Neither runs until the file is closed"
          ],
          "answerIndex": 1,
          "explanation": "The read callback runs in the poll phase. The next phase is check, which runs setImmediate callbacks. The timers phase only comes around on the following loop turn."
        },
        {
          "id": "node-05-event-loop-phases-predict",
          "kind": "predict",
          "level": "advanced",
          "title": "Predict: Event Loop Phases",
          "instructions": "What does this program print? Write each printed line on its own line, then check against what real Node printed.",
          "starterCode": "",
          "snippet": "const fs = require('fs');\nfs.readFile(__filename, () => {\n  setTimeout(() => console.log('timeout'), 0);\n  setImmediate(() => console.log('immediate'));\n  process.nextTick(() => console.log('nextTick'));\n});",
          "expectedOutput": [
            "nextTick",
            "immediate",
            "timeout"
          ],
          "explanation": "The callback runs in the poll phase. nextTick runs right after it finishes. Then the loop moves to the check phase, so immediate prints before the timeout, which has to wait for the next turn."
        }
      ],
      "sectionEn": "Runtime Internals"
    },
    {
      "slug": "node-06-single-threaded-model",
      "titleEn": "Single-threaded Model",
      "order": 6,
      "contentEn": "\"Node is single-threaded\" means **your JavaScript runs on one thread**. Libuv's thread pool and the OS do work on other threads, but your callbacks never run in parallel with each other.\n\nThe upside: no locks, no data races between your functions. The downside: **one slow synchronous task blocks everything**, including every other request.\n\n```js\n// Blocks the whole server for ~2 seconds\napp.get('/report', (req, res) => {\n  const end = Date.now() + 2000;\n  while (Date.now() < end) {}          // CPU-bound loop\n  res.send('done');\n});\n```\n\nFixes: split work into chunks with `setImmediate`, move CPU-heavy work to a **worker thread** or another process, or hand it to a queue. Rule of thumb: Node is excellent for I/O-bound work and needs help for CPU-bound work.\n",
      "labs": [
        {
          "id": "node-06-single-threaded-model-quiz",
          "kind": "quiz",
          "level": "beginner",
          "title": "Check: Single-threaded Model",
          "instructions": "One endpoint runs a 3-second synchronous loop. What happens to other requests during those 3 seconds?",
          "starterCode": "",
          "options": [
            "They are handled by other threads as normal",
            "They wait, because the single JavaScript thread is busy",
            "Node automatically moves the loop to the thread pool",
            "Only requests to the same endpoint wait"
          ],
          "answerIndex": 1,
          "explanation": "All JavaScript callbacks share one thread. While it is stuck in a synchronous loop, the event loop cannot run any other callback, so every connection stalls."
        },
        {
          "id": "node-06-single-threaded-model-predict",
          "kind": "predict",
          "level": "beginner",
          "title": "Predict: Single-threaded Model",
          "instructions": "What does this program print? Write each printed line on its own line, then check against what real Node printed.",
          "starterCode": "",
          "snippet": "const start = Date.now();\nsetTimeout(() => {\n  const waited = Date.now() - start;\n  console.log(waited >= 200 ? 'late' : 'on time');\n}, 10);\nconst end = Date.now() + 200;\nwhile (Date.now() < end) {}\nconsole.log('loop finished');",
          "expectedOutput": [
            "loop finished",
            "late"
          ],
          "explanation": "The 10 ms timer is ready long before the loop ends, but its callback cannot run until the synchronous code finishes. So \"loop finished\" prints first, and the timer reports it was late."
        }
      ],
      "sectionEn": "Runtime Internals"
    },
    {
      "slug": "node-07-worker-threads",
      "titleEn": "Worker Threads",
      "order": 7,
      "contentEn": "`worker_threads` runs JavaScript on **separate threads inside the same process**, each with its own V8 isolate and event loop. Use it for **CPU-bound** work (image processing, parsing big files, hashing), not for waiting on I/O.\n\n```js\nconst { Worker, isMainThread, parentPort, workerData } = require('node:worker_threads');\n\nif (isMainThread) {\n  const w = new Worker(__filename, { workerData: 40 });\n  w.on('message', (n) => console.log('fib =', n));\n} else {\n  const fib = (n) => (n < 2 ? n : fib(n - 1) + fib(n - 2));\n  parentPort.postMessage(fib(workerData));\n}\n```\n\nKey facts:\n- Threads **do not share variables**. Data is copied with `postMessage` (structured clone), or **transferred** (`ArrayBuffer`), or shared via `SharedArrayBuffer` plus `Atomics`.\n- Starting a worker is not free (tens of ms and some memory), so reuse workers with a pool instead of one per task.\n",
      "labs": [
        {
          "id": "node-07-worker-threads-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Worker Threads",
          "instructions": "Which workload benefits most from a worker thread?",
          "starterCode": "",
          "options": [
            "Waiting for a database query to return",
            "Proxying thousands of idle websocket connections",
            "Computing a hash over a 500 MB buffer in JavaScript",
            "Reading a small config file at startup"
          ],
          "answerIndex": 2,
          "explanation": "Worker threads help with CPU-bound JavaScript that would otherwise block the event loop. Waiting on I/O already does not block, so a worker adds cost without benefit."
        }
      ],
      "sectionEn": "Parallelism"
    },
    {
      "slug": "node-08-cluster-module",
      "titleEn": "Cluster Module",
      "order": 8,
      "contentEn": "`cluster` starts **several Node processes** (workers) that **share one listening port**, so a server can use every CPU core. A primary process forks the workers and the OS or the primary distributes incoming connections between them.\n\n```js\nconst cluster = require('node:cluster');\nconst os = require('node:os');\nconst http = require('node:http');\n\nif (cluster.isPrimary) {\n  for (let i = 0; i < os.availableParallelism(); i++) cluster.fork();\n  cluster.on('exit', () => cluster.fork());   // replace a crashed worker\n} else {\n  http.createServer((req, res) => res.end(`pid ${process.pid}`)).listen(3000);\n}\n```\n\nDifferences from worker threads: workers are full **processes** (isolated memory, a crash does not take the others down), but **in-memory state is not shared**. A session store held in a variable would differ per worker, so use Redis or a database for shared state. Today many teams get the same effect by running several containers behind a load balancer or with a process manager such as PM2.\n",
      "labs": [
        {
          "id": "node-08-cluster-module-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Cluster Module",
          "instructions": "A cluster has 4 workers. You keep a request counter in a plain JavaScript variable. What do you observe?",
          "starterCode": "",
          "options": [
            "One shared counter, because they listen on the same port",
            "Four separate counters, because each worker is its own process with its own memory",
            "The counter resets only when the primary restarts",
            "A race condition inside one shared counter"
          ],
          "answerIndex": 1,
          "explanation": "Cluster workers are separate processes. Variables are not shared, so shared state has to live in an external store such as Redis or a database."
        }
      ],
      "sectionEn": "Parallelism"
    },
    {
      "slug": "node-09-child-processes",
      "titleEn": "Child Processes",
      "order": 9,
      "contentEn": "`child_process` lets Node run **other programs** (a shell command, a Python script, another Node file) and talk to them.\n\n| Function | Use it for |\n|---|---|\n| `exec` | A shell command; buffers all output (small outputs only) |\n| `execFile` | Run a program with an argument list, **no shell**; safer |\n| `spawn` | Long-running or large-output commands; output is a **stream** |\n| `fork` | Start another Node script with a built-in message channel |\n\n```js\nconst { execFile } = require('node:child_process');\nexecFile('git', ['rev-parse', '--short', 'HEAD'], (err, stdout) => {\n  if (err) throw err;\n  console.log(stdout.trim());\n});\n```\n\n**Security:** never build a shell string from user input with `exec`. ``exec(`convert ${filename}`)`` is a command-injection hole if `filename` contains `; rm -rf ~`. Prefer `execFile`/`spawn` with an argument array.\n",
      "labs": [
        {
          "id": "node-09-child-processes-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Child Processes",
          "instructions": "You must run `ffmpeg` on a file name supplied by a user. What is the safest approach?",
          "starterCode": "",
          "options": [
            "`exec(\"ffmpeg -i \" + name)`, because exec handles quoting",
            "`spawn(\"ffmpeg\", [\"-i\", name])`, which passes arguments without a shell",
            "`exec` after removing spaces from the name",
            "`fork(\"ffmpeg\")`"
          ],
          "answerIndex": 1,
          "explanation": "An argument array bypasses shell parsing, so metacharacters in the name are just data. `exec` runs a shell, and string-building a command is how injection happens."
        }
      ],
      "sectionEn": "Parallelism"
    },
    {
      "slug": "node-10-async-programming",
      "titleEn": "Async Programming",
      "order": 10,
      "contentEn": "Waiting is the slow part of most programs: waiting for a disk, a database, another server. **Asynchronous** code starts the slow thing, goes on with other work, and handles the result when it arrives. That is how one Node process serves many users.\n\nTwo words people mix up:\n\n- **Concurrency**: several tasks are *in progress* at the same time (their waiting overlaps).\n- **Parallelism**: several tasks are *executing* at the same instant on different cores.\n\nNode gives you concurrency for I/O by default. `await` inside a loop runs tasks **one after another**. To overlap independent work, start them all first and wait together with `Promise.all`:\n\n```js\nconst [user, orders] = await Promise.all([getUser(id), getOrders(id)]);  // overlap\n```\n\nUse `Promise.allSettled` when you want every result even if some fail, and cap the number in flight when the list is large.\n",
      "labs": [
        {
          "id": "node-10-async-programming-quiz",
          "kind": "quiz",
          "level": "beginner",
          "title": "Check: Async Programming",
          "instructions": "You need to call a slow API for 3 independent ids and want the total time to be close to one call. What should you do?",
          "starterCode": "",
          "options": [
            "`for (const id of ids) await call(id)`",
            "`await Promise.all(ids.map(call))`",
            "Wrap each call in `setTimeout(..., 0)`",
            "Use `await` only on the last call"
          ],
          "answerIndex": 1,
          "explanation": "Promise.all starts all calls immediately and waits for them together, so the waits overlap. A for-await loop waits for each call before starting the next."
        },
        {
          "id": "node-10-async-programming-predict",
          "kind": "predict",
          "level": "beginner",
          "title": "Predict: Async Programming",
          "instructions": "What does this program print? Write each printed line on its own line, then check against what real Node printed.",
          "starterCode": "",
          "snippet": "const sleep = (ms) => new Promise((r) => setTimeout(r, ms));\nasync function task(name, ms) {\n  console.log('start', name);\n  await sleep(ms);\n  console.log('end', name);\n}\nasync function main() {\n  await task('a', 30);\n  await task('b', 10);\n  console.log('--');\n  await Promise.all([task('c', 30), task('d', 10)]);\n}\nmain();",
          "expectedOutput": [
            "start a",
            "end a",
            "start b",
            "end b",
            "--",
            "start c",
            "start d",
            "end d",
            "end c"
          ],
          "explanation": "Awaiting a then b runs them in sequence. In Promise.all both start immediately, so c and d start together, and the shorter one (d) finishes first."
        }
      ],
      "sectionEn": "Async, Streams & Events"
    },
    {
      "slug": "node-11-callbacks-promises-async-await",
      "titleEn": "Callbacks, Promises & Async/Await",
      "order": 11,
      "contentEn": "Three styles for the same idea: \"do this when the slow thing finishes\".\n\n```js\n// 1. Error-first callback (the original Node style)\nfs.readFile('a.txt', 'utf8', (err, text) => { if (err) return handle(err); use(text); });\n\n// 2. Promise\nfs.promises.readFile('a.txt', 'utf8').then(use).catch(handle);\n\n// 3. async/await (promises with straight-line syntax)\ntry { use(await fs.promises.readFile('a.txt', 'utf8')); } catch (err) { handle(err); }\n```\n\nRules of thumb:\n- Callbacks must handle `err` first and **never be called twice**.\n- An `async` function always returns a promise; a thrown error becomes a rejection.\n- `await` only pauses *that* function; the rest of the program keeps running.\n- `util.promisify` turns an error-first callback function into one that returns a promise.\n",
      "labs": [
        {
          "id": "node-11-callbacks-promises-async-await-quiz",
          "kind": "quiz",
          "level": "beginner",
          "title": "Check: Callbacks, Promises & Async/Await",
          "instructions": "What does an `async` function return when its body throws an error?",
          "starterCode": "",
          "options": [
            "It throws the error synchronously to the caller",
            "A promise that is rejected with that error",
            "`undefined`",
            "A promise that never settles"
          ],
          "answerIndex": 1,
          "explanation": "Async functions never throw synchronously. Anything thrown inside becomes a rejection of the returned promise, so callers must `await` inside try/catch or add `.catch`."
        },
        {
          "id": "node-11-callbacks-promises-async-await-lab",
          "kind": "code",
          "level": "beginner",
          "title": "Write promisify",
          "instructions": "Write `promisify(fn)`. `fn` takes any arguments followed by an error-first callback `(err, value)`. `promisify(fn)` must return a new function that takes the same arguments (without the callback) and returns a Promise that resolves with `value`, or rejects with `err`.",
          "starterCode": "function promisify(fn) {\n  // return a function that returns a Promise\n}\n",
          "testCode": "const add = (a, b, cb) => setTimeout(() => cb(null, a + b), 5);\nconst boom = (cb) => setTimeout(() => cb(new Error('nope')), 5);\npromisify(add)(2, 3).then((v) => check(v, 5, 'resolves with the value'));\npromisify(boom)().catch((e) => check(e.message, 'nope', 'rejects with the error'));\n",
          "hint": "Return an arrow function using rest args, create `new Promise`, and call `fn(...args, callback)` where the callback calls `reject` or `resolve`.",
          "solution": "function promisify(fn) {\n  return (...args) =>\n    new Promise((resolve, reject) => {\n      fn(...args, (err, value) => (err ? reject(err) : resolve(value)));\n    });\n}"
        }
      ],
      "sectionEn": "Async, Streams & Events"
    },
    {
      "slug": "node-12-streams-buffers",
      "titleEn": "Streams & Buffers",
      "order": 12,
      "contentEn": "A **Buffer** is a fixed-size chunk of raw bytes. A **stream** moves data in chunks over time, so you never need the whole thing in memory.\n\n```js\n// Reads a 10 GB file with a few KB of memory\nfs.createReadStream('big.log').pipe(zlib.createGzip()).pipe(fs.createWriteStream('big.log.gz'));\n```\n\nRemember:\n- A string's `length` counts characters, a Buffer's `length` counts **bytes**. `'é'` is 1 character but 2 bytes in UTF-8.\n- `readFile` loads everything into memory. For big or unbounded data, stream it.\n- **Backpressure**: if the consumer is slower than the producer, the producer must pause. `pipe()` and `stream.pipeline()` handle this for you; hand-written `write()` loops must respect the boolean `write()` returns and the `'drain'` event.\n- Prefer `pipeline()` over `pipe()`: it forwards errors and cleans up every stream.\n",
      "labs": [
        {
          "id": "node-12-streams-buffers-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Streams & Buffers",
          "instructions": "A server must send a 4 GB file to a client. What is the right approach?",
          "starterCode": "",
          "options": [
            "`fs.readFileSync` then `res.end(data)`",
            "`await fs.promises.readFile` then `res.send(data)`",
            "`pipeline(fs.createReadStream(path), res, cb)`",
            "Split the file in 4 pieces and send them with `setTimeout`"
          ],
          "answerIndex": 2,
          "explanation": "Streaming keeps memory flat and respects backpressure from slow clients. Reading the whole file would need 4 GB of memory per request."
        },
        {
          "id": "node-12-streams-buffers-predict",
          "kind": "predict",
          "level": "intermediate",
          "title": "Predict: Streams & Buffers",
          "instructions": "What does this program print? Write each printed line on its own line, then check against what real Node printed.",
          "starterCode": "",
          "snippet": "const b = Buffer.from('héllo');\nconsole.log(b.length);\nconsole.log('héllo'.length);\nconsole.log(b.toString('hex'));\nconsole.log(Buffer.concat([Buffer.from('ab'), Buffer.from('c')]).toString());",
          "expectedOutput": [
            "6",
            "5",
            "68c3a96c6c6f",
            "abc"
          ],
          "explanation": "'é' takes two bytes in UTF-8 (c3 a9), so the Buffer has 6 bytes while the string has 5 characters. Concat joins the byte sequences."
        }
      ],
      "sectionEn": "Async, Streams & Events"
    },
    {
      "slug": "node-13-readable-writable-duplex-streams",
      "titleEn": "Readable, Writable & Duplex Streams",
      "order": 13,
      "contentEn": "Four kinds of stream:\n\n| Type | Direction | Example |\n|---|---|---|\n| **Readable** | produces data | `fs.createReadStream`, `http` request on the server |\n| **Writable** | consumes data | `fs.createWriteStream`, `http` response |\n| **Duplex** | both, independent | a TCP socket |\n| **Transform** | Duplex whose output is computed from its input | `zlib.createGzip`, a CSV parser |\n\nModern code often uses **async iteration** and generators:\n\n```js\nfor await (const chunk of fs.createReadStream('a.log', 'utf8')) process(chunk);\n```\n\nThe classic streaming bug: **chunk boundaries do not respect your data boundaries.** A chunk can end in the middle of a line, a JSON document, or a multi-byte character. Always keep the unfinished tail and prepend it to the next chunk.\n",
      "labs": [
        {
          "id": "node-13-readable-writable-duplex-streams-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Readable, Writable & Duplex Streams",
          "instructions": "Which stream type fits \"take uploaded CSV bytes in, emit parsed rows out\"?",
          "starterCode": "",
          "options": [
            "Readable",
            "Writable",
            "Transform",
            "A plain Buffer"
          ],
          "answerIndex": 2,
          "explanation": "A Transform is a Duplex stream whose readable side is derived from what was written to the writable side. That is exactly parse-as-you-go."
        },
        {
          "id": "node-13-readable-writable-duplex-streams-lab",
          "kind": "code",
          "level": "intermediate",
          "title": "Split chunks into lines",
          "instructions": "Chunks of a text stream can end in the middle of a line. Write `createLineSplitter()` which returns an object with:\n\n- `push(chunk)` returns an array of the **complete** lines found so far (without the newline) and remembers the unfinished tail,\n- `end()` returns `[]`, or `[tail]` if an unfinished last line is left.",
          "starterCode": "function createLineSplitter() {\n  return {\n    push(chunk) {\n      return [];\n    },\n    end() {\n      return [];\n    },\n  };\n}\n",
          "testCode": "const s = createLineSplitter();\ncheck(s.push('ab\\ncd'), ['ab'], 'emits the complete line, keeps \"cd\"');\ncheck(s.push('ef\\ngh\\n'), ['cdef', 'gh'], 'joins the tail with the next chunk');\ncheck(s.end(), [], 'nothing left after a trailing newline');\nconst t = createLineSplitter();\nt.push('tail');\ncheck(t.end(), ['tail'], 'end() returns an unfinished last line');\n",
          "hint": "Keep a `rest` string. On push: `(rest + chunk).split('\\n')`, the last element is the new `rest`, everything before it is complete.",
          "solution": "function createLineSplitter() {\n  let rest = '';\n  return {\n    push(chunk) {\n      const parts = (rest + chunk).split('\\n');\n      rest = parts.pop();\n      return parts;\n    },\n    end() {\n      const last = rest;\n      rest = '';\n      return last ? [last] : [];\n    },\n  };\n}"
        }
      ],
      "sectionEn": "Async, Streams & Events"
    },
    {
      "slug": "node-14-eventemitter",
      "titleEn": "EventEmitter",
      "order": 14,
      "contentEn": "`EventEmitter` is Node's publish/subscribe building block. Streams, HTTP servers and many libraries are EventEmitters.\n\n```js\nconst { EventEmitter } = require('node:events');\nconst bus = new EventEmitter();\nbus.on('order', (o) => console.log('got', o.id));\nbus.once('order', () => console.log('first only'));\nbus.emit('order', { id: 7 });\n```\n\nThings that surprise people:\n- **`emit` is synchronous.** Listeners run immediately, in the order they were added, before `emit` returns.\n- An `'error'` event with **no listener throws** and can crash the process. Always attach an error listener to long-lived emitters.\n- Listeners you never remove keep their closures alive: that is the classic **memory leak**. Node warns when more than 10 listeners are added to one event.\n- `once` removes the listener before calling it; use `off`/`removeListener` to unsubscribe.\n",
      "labs": [
        {
          "id": "node-14-eventemitter-quiz",
          "kind": "quiz",
          "level": "beginner",
          "title": "Check: EventEmitter",
          "instructions": "`emitter.emit('error', new Error('x'))` is called and nobody listens for `'error'`. What happens?",
          "starterCode": "",
          "options": [
            "Nothing, the event is ignored",
            "The error is logged and execution continues",
            "The error is thrown, and if uncaught it crashes the process",
            "The error is queued until a listener is added"
          ],
          "answerIndex": 2,
          "explanation": "`error` is special. Without a listener, EventEmitter throws the error, because silently dropping failures would hide bugs."
        },
        {
          "id": "node-14-eventemitter-predict",
          "kind": "predict",
          "level": "beginner",
          "title": "Predict: EventEmitter",
          "instructions": "What does this program print? Write each printed line on its own line, then check against what real Node printed.",
          "starterCode": "",
          "snippet": "const EventEmitter = require('events');\nconst e = new EventEmitter();\ne.on('hi', () => console.log('listener 1'));\ne.once('hi', () => console.log('once'));\nconsole.log('before');\ne.emit('hi');\ne.emit('hi');\nconsole.log('after');",
          "expectedOutput": [
            "before",
            "listener 1",
            "once",
            "listener 1",
            "after"
          ],
          "explanation": "emit runs the listeners synchronously, so output appears between \"before\" and \"after\". The second emit finds only the permanent listener, because the once listener removed itself."
        },
        {
          "id": "node-14-eventemitter-lab",
          "kind": "code",
          "level": "beginner",
          "title": "Build a tiny EventEmitter",
          "instructions": "Implement the class `Emitter` with `on(name, fn)`, `once(name, fn)`, `off(name, fn)` and `emit(name, ...args)`. `on`, `once` and `off` return `this`. `emit` calls the listeners in the order they were added and returns `true` if any listener ran, otherwise `false`. A `once` listener runs at most one time.",
          "starterCode": "class Emitter {\n  on(name, fn) { return this; }\n  once(name, fn) { return this; }\n  off(name, fn) { return this; }\n  emit(name, ...args) { return false; }\n}\n",
          "testCode": "const e = new Emitter();\nconst seen = [];\ne.on('x', (v) => seen.push('a' + v));\ne.once('x', (v) => seen.push('b' + v));\ncheck(e.emit('x', 1), true, 'emit returns true when a listener ran');\ne.emit('x', 2);\ncheck(seen, ['a1', 'b1', 'a2'], 'listeners run in order; once runs a single time');\nconst f = () => seen.push('f');\ne.on('y', f);\ne.off('y', f);\ncheck(e.emit('y'), false, 'off removes the listener');\ncheck(e.on('z', f) === e, true, 'on returns this');\n",
          "hint": "Store listeners in a Map from name to an array. For `once`, register a wrapper that first calls `off` with itself, then calls your function. Iterate over a copy of the array in `emit`.",
          "solution": "class Emitter {\n  constructor() {\n    this.map = new Map();\n  }\n  on(name, fn) {\n    if (!this.map.has(name)) this.map.set(name, []);\n    this.map.get(name).push(fn);\n    return this;\n  }\n  off(name, fn) {\n    const list = this.map.get(name);\n    if (list) {\n      const i = list.indexOf(fn);\n      if (i >= 0) list.splice(i, 1);\n    }\n    return this;\n  }\n  once(name, fn) {\n    const wrapper = (...args) => {\n      this.off(name, wrapper);\n      fn(...args);\n    };\n    return this.on(name, wrapper);\n  }\n  emit(name, ...args) {\n    const list = this.map.get(name);\n    if (!list || list.length === 0) return false;\n    for (const fn of [...list]) fn(...args);\n    return true;\n  }\n}"
        }
      ],
      "sectionEn": "Async, Streams & Events"
    },
    {
      "slug": "node-15-node-js-modules",
      "titleEn": "Node.js Modules",
      "order": 15,
      "contentEn": "A **module** is a file that exports some values for other files to import. In CommonJS, each file gets its own scope and three helpers: `require`, `module`, and `exports`.\n\n```js\n// math.js\nexports.add = (a, b) => a + b;          // add a property\n// or replace everything:\nmodule.exports = { add: (a, b) => a + b };\n\n// app.js\nconst { add } = require('./math');\n```\n\nHow `require('x')` resolves: built-in (`node:fs`), then a relative or absolute file path, then `node_modules` searching upward from the current folder. The result is **cached**: a module's code runs once, and every later `require` returns the same object.\n\nThe classic trap: `exports` is just a shortcut variable pointing at `module.exports`. **Assigning to `exports` does nothing** because `require` returns `module.exports`.\n",
      "labs": [
        {
          "id": "node-15-node-js-modules-quiz",
          "kind": "quiz",
          "level": "beginner",
          "title": "Check: Node.js Modules",
          "instructions": "In a CommonJS file you write `exports = { add }` and another file does `require('./that')`. What does it get?",
          "starterCode": "",
          "options": [
            "An object with `add`",
            "An empty object, because `require` returns `module.exports`, which `exports =` did not change",
            "`undefined`",
            "A SyntaxError is thrown"
          ],
          "answerIndex": 1,
          "explanation": "`exports` is a local variable that starts as a reference to `module.exports`. Reassigning it breaks that link. Use `module.exports = ...` or add properties with `exports.add = ...`."
        },
        {
          "id": "node-15-node-js-modules-predict",
          "kind": "predict",
          "level": "beginner",
          "title": "Predict: Node.js Modules",
          "instructions": "What does this program print? Write each printed line on its own line, then check against what real Node printed.",
          "starterCode": "",
          "snippet": "console.log(typeof module, typeof exports, module.exports === exports);\nexports.a = 1;\nmodule.exports = { b: 2 };\nconsole.log(exports.a, module.exports.a, module.exports.b);",
          "expectedOutput": [
            "object object true",
            "1 undefined 2"
          ],
          "explanation": "At first exports and module.exports are the same object. Setting exports.a changes it. Then module.exports is replaced with a new object, so module.exports.a is undefined, while the old exports object still has a."
        }
      ],
      "sectionEn": "Modules"
    },
    {
      "slug": "node-16-commonjs-vs-es-modules",
      "titleEn": "CommonJS vs ES Modules",
      "order": 16,
      "contentEn": "Node supports two module systems.\n\n| | CommonJS (CJS) | ES Modules (ESM) |\n|---|---|---|\n| Syntax | `require()`, `module.exports` | `import`, `export` |\n| Loading | synchronous, at runtime | static analysis, asynchronous |\n| Enable with | `.js` default, or `.cjs` | `\"type\": \"module\"` in package.json, or `.mjs` |\n| `__dirname` / `__filename` | available | not available: use `import.meta.dirname` / `import.meta.url` (Node 20.11+) |\n| Top-level `await` | no | yes |\n| File extensions in paths | optional | required for relative imports (`./a.js`) |\n\nInterop: ESM can `import` CommonJS (you get `module.exports` as the default export). CommonJS cannot `require()` an ES module in older versions of Node; use dynamic `import()`, which returns a promise.\n\nImports are **live bindings** in ESM (the importer sees later changes to an export) while `require` copies the value of `module.exports` at that moment.\n",
      "labs": [
        {
          "id": "node-16-commonjs-vs-es-modules-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: CommonJS vs ES Modules",
          "instructions": "In an ES module file you use `__dirname` and get a ReferenceError. What is the modern fix?",
          "starterCode": "",
          "options": [
            "Add `const __dirname = require('path')`",
            "Use `import.meta.dirname` (or derive it from `import.meta.url`)",
            "Rename the file to `.cjs` and keep the ES `import` statements",
            "Wrap the file in a function"
          ],
          "answerIndex": 1,
          "explanation": "ES modules do not get the CommonJS wrapper variables. `import.meta.dirname` exists on current Node, and `fileURLToPath(import.meta.url)` works everywhere."
        }
      ],
      "sectionEn": "Modules"
    },
    {
      "slug": "node-17-middleware-architecture",
      "titleEn": "Middleware Architecture",
      "order": 17,
      "contentEn": "A **middleware** is a function that sees the request on its way in and the response on its way out. Each one can do work, then either end the request or call `next()` to pass control on. Chained together they form a pipeline.\n\n```js\napp.use(logRequest);        // 1. log\napp.use(parseBody);         // 2. parse JSON\napp.use(requireAuth);       // 3. reject if not signed in\napp.get('/me', handler);    // 4. the actual endpoint\n```\n\nOrder matters: authentication must come before the routes it protects, and error handlers go last.\n\nIn \"onion\" style (Koa, and async Express 5 code) each middleware does work **before** calling `await next()` and more work **after** it returns, which is perfect for timing, transactions or response shaping.\n\nDo not forget to call `next()` (or end the response). Otherwise the request hangs forever.\n",
      "labs": [
        {
          "id": "node-17-middleware-architecture-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Middleware Architecture",
          "instructions": "A middleware neither calls `next()` nor sends a response. What does the client see?",
          "starterCode": "",
          "options": [
            "A 500 error",
            "The next middleware runs anyway",
            "The request hangs until a timeout",
            "A 404"
          ],
          "answerIndex": 2,
          "explanation": "Express waits for you to either respond or pass control on. Doing neither leaves the connection open."
        },
        {
          "id": "node-17-middleware-architecture-lab",
          "kind": "code",
          "level": "intermediate",
          "title": "Compose middleware",
          "instructions": "Write `compose(middlewares)`. It returns `run(ctx)`, which runs each `async (ctx, next) => {}` in order. Calling `next()` runs the following middleware, and `await next()` resumes when everything after it has finished (the \"onion\"). `run` returns a Promise. If a middleware calls `next()` twice, the promise must reject with the message `next() called twice`.",
          "starterCode": "function compose(middlewares) {\n  return function run(ctx) {\n    return Promise.resolve();\n  };\n}\n",
          "testCode": "const log = [];\nconst run = compose([\n  async (ctx, next) => { log.push('a1'); await next(); log.push('a2'); },\n  async (ctx, next) => { log.push('b1'); await next(); log.push('b2'); },\n  async (ctx) => { log.push('c'); ctx.done = true; },\n]);\nconst ctx = {};\nrun(ctx).then(() => {\n  check(log, ['a1', 'b1', 'c', 'b2', 'a2'], 'runs in onion order');\n  check(ctx.done, true, 'all middlewares share the same ctx');\n});\ncompose([async (c, next) => { await next(); await next(); }, async () => {}])({}).catch((e) =>\n  check(e.message, 'next() called twice', 'rejects when next() is called twice')\n);\n",
          "hint": "Write a recursive `dispatch(i)` that calls `middlewares[i](ctx, () => dispatch(i + 1))`. Remember the highest index called so far to detect a second `next()`.",
          "solution": "function compose(middlewares) {\n  return function run(ctx) {\n    let last = -1;\n    function dispatch(i) {\n      if (i <= last) throw new Error('next() called twice');\n      last = i;\n      const fn = middlewares[i];\n      if (!fn) return Promise.resolve();\n      return Promise.resolve(fn(ctx, () => dispatch(i + 1)));\n    }\n    return dispatch(0);\n  };\n}"
        }
      ],
      "sectionEn": "HTTP & Express"
    },
    {
      "slug": "node-18-express-js-architecture",
      "titleEn": "Express.js Architecture",
      "order": 18,
      "contentEn": "Express is a thin layer over Node's `http` module made of three ideas: an **app** (a function `(req, res)` Node can call), a **router** (matches method + path), and a **middleware stack**.\n\n```js\nconst app = express();\napp.use(express.json());                          // middleware\napp.use('/api/users', usersRouter);               // mount a sub-router\napp.get('/health', (req, res) => res.json({ ok: true }));\napp.use((err, req, res, next) => {                // error handler: exactly 4 params\n  res.status(err.status ?? 500).json({ error: err.message });\n});\n```\n\nPoints that trip people up:\n- An **error handler is recognised by its 4 parameters**. If you declare only 3 it is a normal middleware.\n- Register error handlers **last**.\n- In Express 5, a rejected promise or thrown error from an `async` handler is passed to the error handler automatically. In Express 4 you must catch it and call `next(err)` yourself.\n- Keep the layers separate: route → controller (parse input) → use case (business rules) → service/repository (data). Handlers that talk to the database directly become untestable.\n",
      "labs": [
        {
          "id": "node-18-express-js-architecture-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Express.js Architecture",
          "instructions": "How does Express recognise a function as an error-handling middleware?",
          "starterCode": "",
          "options": [
            "It must be registered with `app.error()`",
            "Its name must end with `Handler`",
            "It declares four parameters: `(err, req, res, next)`",
            "It must be the first middleware registered"
          ],
          "answerIndex": 2,
          "explanation": "Express checks the function's arity. Four parameters means error handler, so removing the unused `next` parameter silently turns it into an ordinary middleware."
        }
      ],
      "sectionEn": "HTTP & Express"
    },
    {
      "slug": "node-19-rest-api-design",
      "titleEn": "REST API Design",
      "order": 19,
      "contentEn": "REST organises an API around **resources** (nouns) identified by URLs, manipulated with standard HTTP methods.\n\n```text\nGET    /api/orders          list (with ?page=2&limit=20)\nPOST   /api/orders          create        → 201 Created + Location header\nGET    /api/orders/42       read one\nPATCH  /api/orders/42       partial update\nPUT    /api/orders/42       replace\nDELETE /api/orders/42       remove        → 204 No Content\nGET    /api/users/7/orders  a sub-resource\n```\n\nGood habits:\n- **Plural nouns, no verbs in paths** (`/orders`, not `/getOrders`). Actions that do not fit CRUD become sub-resources (`POST /orders/42/cancellation`).\n- Return a **consistent error shape** (`{ \"error\": { \"code\": \"...\", \"message\": \"...\" } }`).\n- **Paginate** every list; prefer cursors for large or changing data.\n- Version deliberately (`/v1/`) before you have clients you cannot update.\n- Make `PUT`, `DELETE` and well-designed `POST` operations **idempotent** where you can (idempotency keys for payments), so a retry is safe.\n",
      "labs": [
        {
          "id": "node-19-rest-api-design-quiz",
          "kind": "quiz",
          "level": "beginner",
          "title": "Check: REST API Design",
          "instructions": "Which design is the most RESTful way to cancel order 42?",
          "starterCode": "",
          "options": [
            "`GET /cancelOrder?id=42`",
            "`POST /orders/cancel/42`",
            "`POST /orders/42/cancellation`, or `PATCH /orders/42` with `{ \"status\": \"cancelled\" }`",
            "`DELETE /orders` with the id in the body"
          ],
          "answerIndex": 2,
          "explanation": "Resources are nouns. Cancellation becomes a sub-resource or a state change on the order. A GET must be safe, so it should never cancel anything."
        },
        {
          "id": "node-19-rest-api-design-lab",
          "kind": "code",
          "level": "beginner",
          "title": "Match route patterns",
          "instructions": "Write `matchRoute(pattern, path)`. Patterns contain literal segments and `:name` parameters, for example `/users/:id/posts/:postId`. Return an object of the parameters (URL-decoded) when the path matches, or `null` when it does not. The number of segments must be equal. Ignore leading and trailing slashes.",
          "starterCode": "function matchRoute(pattern, path) {\n  return null;\n}\n",
          "testCode": "check(matchRoute('/users/:id', '/users/42'), { id: '42' }, 'one parameter');\ncheck(matchRoute('/users/:id/posts/:postId', '/users/7/posts/9'), { id: '7', postId: '9' }, 'two parameters');\ncheck(matchRoute('/users/:id', '/posts/42'), null, 'literal segment must match');\ncheck(matchRoute('/users/:id', '/users/42/extra'), null, 'segment counts must match');\ncheck(matchRoute('/tag/:name', '/tag/a%20b/'), { name: 'a b' }, 'decodes and ignores trailing slash');\n",
          "hint": "Split both strings on `/` and drop empty parts. Compare lengths, then walk the segments: a part starting with `:` captures, anything else must be equal.",
          "solution": "function matchRoute(pattern, path) {\n  const p = pattern.split('/').filter(Boolean);\n  const s = path.split('/').filter(Boolean);\n  if (p.length !== s.length) return null;\n  const params = {};\n  for (let i = 0; i < p.length; i++) {\n    if (p[i].startsWith(':')) params[p[i].slice(1)] = decodeURIComponent(s[i]);\n    else if (p[i] !== s[i]) return null;\n  }\n  return params;\n}"
        }
      ],
      "sectionEn": "HTTP & Express"
    },
    {
      "slug": "node-20-http-methods-status-codes",
      "titleEn": "HTTP Methods & Status Codes",
      "order": 20,
      "contentEn": "**Methods** say what you want to do; **status codes** say what happened.\n\n| Method | Safe (no side effects) | Idempotent (repeat = same result) |\n|---|---|---|\n| GET, HEAD | yes | yes |\n| PUT, DELETE | no | yes |\n| POST | no | **no** |\n| PATCH | no | not guaranteed |\n\nStatus code families: **2xx** success, **3xx** redirect, **4xx** the client did something wrong, **5xx** the server failed.\n\nThe ones you will use daily:\n- `200 OK`, `201 Created`, `204 No Content` (success with no body)\n- `400 Bad Request` (malformed input), `422 Unprocessable Content` (well-formed but invalid)\n- `401 Unauthorized` means **not authenticated** (no or bad credentials); `403 Forbidden` means authenticated but **not allowed**\n- `404 Not Found`, `409 Conflict` (duplicate, version clash), `429 Too Many Requests`\n- `500 Internal Server Error`, `502/503/504` for upstream and availability problems\n\nNever return `200` with an error in the body: clients, caches and monitoring rely on the status line.\n",
      "labs": [
        {
          "id": "node-20-http-methods-status-codes-quiz",
          "kind": "quiz",
          "level": "beginner",
          "title": "Check: HTTP Methods & Status Codes",
          "instructions": "A signed-in user without admin rights calls an admin-only endpoint. Which status fits best?",
          "starterCode": "",
          "options": [
            "401 Unauthorized",
            "403 Forbidden",
            "404 Not Found",
            "400 Bad Request"
          ],
          "answerIndex": 1,
          "explanation": "The server knows who they are (so they are authenticated) but refuses the action: 403. 401 is for missing or invalid credentials. (Some APIs return 404 deliberately to hide that a resource exists.)"
        },
        {
          "id": "node-20-http-methods-status-codes-lab",
          "kind": "code",
          "level": "beginner",
          "title": "Pick the success status",
          "instructions": "Write `successStatus(method, { created, hasBody })` for a request that succeeded. Return `201` when the method is `POST` and `created` is true. Return `204` when there is no body to return (`hasBody` is false) for `DELETE`, `PUT` or `PATCH`. For everything else return `200`. Method names are upper-case.",
          "starterCode": "function successStatus(method, { created, hasBody }) {\n  return 200;\n}\n",
          "testCode": "check(successStatus('POST', { created: true, hasBody: true }), 201, 'POST that creates → 201');\ncheck(successStatus('POST', { created: false, hasBody: true }), 200, 'POST that does not create → 200');\ncheck(successStatus('DELETE', { created: false, hasBody: false }), 204, 'DELETE with no body → 204');\ncheck(successStatus('PATCH', { created: false, hasBody: true }), 200, 'PATCH returning the resource → 200');\ncheck(successStatus('GET', { created: false, hasBody: false }), 200, 'GET → 200');\n",
          "hint": "Check the POST-and-created case first, then the empty-body case for DELETE/PUT/PATCH, then fall back to 200.",
          "solution": "function successStatus(method, { created, hasBody }) {\n  if (method === 'POST' && created) return 201;\n  if (!hasBody && (method === 'DELETE' || method === 'PUT' || method === 'PATCH')) return 204;\n  return 200;\n}"
        }
      ],
      "sectionEn": "HTTP & Express"
    },
    {
      "slug": "node-21-authentication-authorization",
      "titleEn": "Authentication & Authorization",
      "order": 21,
      "contentEn": "Two different questions that are often blurred together:\n\n- **Authentication (authn)**: *who are you?* Prove an identity with a password, a one-time code, a passkey, or \"Sign in with Google\".\n- **Authorization (authz)**: *what may you do?* Decide whether this identity can perform this action on this resource.\n\nTypical flow: authenticate once, then **authorize on every request**.\n\n```js\nfunction requireRole(role) {\n  return (req, res, next) => {\n    if (!req.user) return res.status(401).end();          // not authenticated\n    if (req.user.role !== role) return res.status(403).end(); // authenticated, not allowed\n    next();\n  };\n}\n```\n\nModels: **RBAC** (roles carry permissions: admin, editor, user) is simple and covers most apps. Add **ownership checks** (\"users may edit only their own posts\"), and move to **ABAC** (rules over attributes such as department or time) only when roles stop being enough.\n\nPasswords: never store them or a plain SHA hash. Use a slow, salted password hash (**argon2id**, bcrypt or scrypt), return the **same error** for \"no such user\" and \"wrong password\", and rate-limit login.\n",
      "labs": [
        {
          "id": "node-21-authentication-authorization-quiz",
          "kind": "quiz",
          "level": "beginner",
          "title": "Check: Authentication & Authorization",
          "instructions": "Why return the same error message for \"unknown email\" and \"wrong password\" on login?",
          "starterCode": "",
          "options": [
            "It is faster to implement",
            "Browsers require identical messages",
            "To avoid an account-enumeration oracle that tells attackers which emails are registered",
            "Because HTTP only allows one login error code"
          ],
          "answerIndex": 2,
          "explanation": "Different messages let an attacker test whether an email exists. Identical responses (and similar timing) reveal nothing."
        },
        {
          "id": "node-21-authentication-authorization-lab",
          "kind": "code",
          "level": "beginner",
          "title": "Write the permission check",
          "instructions": "Write `can(user, action, resource)` where `user` is `{ id, role }` or `null`, `action` is `'read'`, `'update'` or `'delete'`, and `resource` is `{ ownerId }`.\n\n- Anonymous users (`null`) can do nothing.\n- `admin` can do everything.\n- Everyone signed in can `read`.\n- `editor` can also `update` any resource.\n- Any other signed-in user can `update` or `delete` only resources they own (`resource.ownerId === user.id`).",
          "starterCode": "function can(user, action, resource) {\n  return false;\n}\n",
          "testCode": "const post = { ownerId: 'u1' };\ncheck(can(null, 'read', post), false, 'anonymous cannot read');\ncheck(can({ id: 'a', role: 'admin' }, 'delete', post), true, 'admin can delete');\ncheck(can({ id: 'u2', role: 'user' }, 'read', post), true, 'signed-in users can read');\ncheck(can({ id: 'u2', role: 'user' }, 'update', post), false, 'users cannot update others');\ncheck(can({ id: 'u1', role: 'user' }, 'update', post), true, 'owners can update');\ncheck(can({ id: 'u1', role: 'user' }, 'delete', post), true, 'owners can delete');\ncheck(can({ id: 'e1', role: 'editor' }, 'update', post), true, 'editors can update anything');\ncheck(can({ id: 'e1', role: 'editor' }, 'delete', post), false, 'editors cannot delete others');\n",
          "hint": "Handle the special cases first (no user, admin, read), then editor update, and finally fall back to an ownership check restricted to update/delete.",
          "solution": "function can(user, action, resource) {\n  if (!user) return false;\n  if (user.role === 'admin') return true;\n  if (action === 'read') return true;\n  if (user.role === 'editor' && action === 'update') return true;\n  return resource.ownerId === user.id && (action === 'update' || action === 'delete');\n}"
        }
      ],
      "sectionEn": "Auth & Sessions"
    },
    {
      "slug": "node-22-jwt-refresh-tokens",
      "titleEn": "JWT & Refresh Tokens",
      "order": 22,
      "contentEn": "A **JWT** is three base64url parts joined by dots: `header.payload.signature`.\n\n```text\neyJhbGciOiJIUzI1NiJ9 . eyJzdWIiOiJ1MSIsImV4cCI6MTc2MDAwMDAwMH0 . <HMAC of the first two parts>\n```\n\n- The payload is **encoded, not encrypted**. Anyone can read it. Never put secrets in it.\n- The **signature** proves it was not changed. A server must **verify the signature** (and pin the algorithm, rejecting `alg: none`) before trusting any claim, and check `exp`, `iss` and `aud`.\n- Decoding a token is **not** verifying it.\n\nThe usual design:\n\n| Token | Lifetime | Where it lives | Purpose |\n|---|---|---|---|\n| Access token (JWT) | ~5–15 minutes | memory / Authorization header | calls the API |\n| Refresh token | days to weeks | `HttpOnly; Secure; SameSite` cookie, stored **hashed** on the server | gets a new access token |\n\nRotate the refresh token on every use and revoke the whole family if an old one is replayed. A short-lived access token limits damage because a JWT cannot be revoked before it expires unless you keep a deny-list.\n",
      "labs": [
        {
          "id": "node-22-jwt-refresh-tokens-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: JWT & Refresh Tokens",
          "instructions": "A backend decodes a JWT's payload and trusts `role: \"admin\"` without checking the signature. What is the flaw?",
          "starterCode": "",
          "options": [
            "Payloads are encrypted, so the role cannot be read",
            "Anyone can create a token with any payload, because only the signature proves it was not tampered with",
            "JWTs cannot contain a role",
            "The token will be rejected by the browser"
          ],
          "answerIndex": 1,
          "explanation": "The payload is just base64. Without verifying the signature with the secret or public key, an attacker can forge a token claiming to be an admin."
        },
        {
          "id": "node-22-jwt-refresh-tokens-lab",
          "kind": "code",
          "level": "intermediate",
          "title": "Read a JWT payload",
          "instructions": "Write `decodePayload(token)` that returns the parsed JSON payload of a JWT (base64url, so `-` and `_` replace `+` and `/`, and padding `=` may be missing). Then write `isExpired(token, nowSeconds)` which returns `true` when the payload's `exp` is missing or not later than `nowSeconds`. (This only reads the token; real code must verify the signature first.) You can use `atob` and `TextDecoder`.",
          "starterCode": "function decodePayload(token) {\n  return null;\n}\nfunction isExpired(token, nowSeconds) {\n  return false;\n}\n",
          "testCode": "const b64url = (s) => btoa(s).replace(/\\+/g, '-').replace(/\\//g, '_').replace(/=+$/, '');\nconst make = (payload) => 'e30.' + b64url(JSON.stringify(payload)) + '.sig';\ncheck(decodePayload(make({ sub: 'u1', role: 'admin' })), { sub: 'u1', role: 'admin' }, 'decodes the payload');\ncheck(decodePayload(make({ q: '>>>???' })), { q: '>>>???' }, 'handles - and _ from base64url');\ncheck(isExpired(make({ exp: 100 }), 200), true, 'past exp is expired');\ncheck(isExpired(make({ exp: 300 }), 200), false, 'future exp is valid');\ncheck(isExpired(make({ sub: 'x' }), 200), true, 'missing exp counts as expired');\n",
          "hint": "Take the middle part of `token.split('.')`, convert `-`→`+` and `_`→`/`, pad with `=` to a multiple of 4, then `atob`, turn the characters into bytes, decode them as UTF-8 and `JSON.parse`.",
          "solution": "function decodePayload(token) {\n  const part = token.split('.')[1];\n  const b64 = part.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(part.length / 4) * 4, '=');\n  const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));\n  return JSON.parse(new TextDecoder().decode(bytes));\n}\nfunction isExpired(token, nowSeconds) {\n  const { exp } = decodePayload(token);\n  return typeof exp !== 'number' || exp <= nowSeconds;\n}"
        }
      ],
      "sectionEn": "Auth & Sessions"
    },
    {
      "slug": "node-23-session-management",
      "titleEn": "Session Management",
      "order": 23,
      "contentEn": "After login, the server must recognise the user on later requests. **Server-side sessions** store state on the server and give the browser an opaque, unguessable id in a cookie. JWTs put state in the token instead.\n\nCookie flags are not optional:\n\n- `HttpOnly`: JavaScript cannot read it, so XSS cannot steal it\n- `Secure`: sent only over HTTPS\n- `SameSite=Lax` (or `Strict`): not sent on most cross-site requests, which blunts CSRF\n- A sensible `Max-Age` / `Path`\n\nLifecycle rules that stop the common attacks:\n- **Regenerate the session id on login** (prevents session fixation).\n- **Idle timeout** (expire after N minutes of inactivity) *and* **absolute timeout** (expire after N hours no matter what).\n- **Destroy the session on logout** on the server, not only the cookie.\n- Store session data in Redis or a database so all server instances share it.\n- For cookie-based sessions protect state-changing requests against **CSRF** (SameSite plus a token for sensitive actions).\n\nServer sessions are easy to revoke (delete the row). Stateless JWTs scale simply but are hard to revoke. Many apps use both: a session cookie for browsers and tokens for third-party API clients.\n",
      "labs": [
        {
          "id": "node-23-session-management-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Session Management",
          "instructions": "Why should a server issue a new session id when a user logs in?",
          "starterCode": "",
          "options": [
            "To make the cookie shorter",
            "To prevent session fixation, where an attacker plants a known session id before the user signs in",
            "Because ids expire at midnight",
            "To allow multiple logins with the same password"
          ],
          "answerIndex": 1,
          "explanation": "If the pre-login id were kept, an attacker who knew it would become authenticated as soon as the victim logged in. A fresh id after authentication breaks that attack."
        },
        {
          "id": "node-23-session-management-lab",
          "kind": "code",
          "level": "intermediate",
          "title": "Session store with two timeouts",
          "instructions": "Write the class `SessionStore` with a constructor taking `{ idleMs, absoluteMs }`.\n\n- `create(userId, now)` stores a session and returns a hard-to-guess id string. In real code use `crypto.randomUUID()`.\n- `get(id, now)` returns the `userId`, or `null` if the session is unknown, has been idle for `idleMs` or more since it was last used, or is `absoluteMs` or more old. A successful `get` counts as activity and refreshes the idle timer.\n- `destroy(id)` removes the session.\n\nTime is passed in as `now` (milliseconds) so it is easy to test.",
          "starterCode": "class SessionStore {\n  constructor({ idleMs, absoluteMs }) {}\n  create(userId, now) { return ''; }\n  get(id, now) { return null; }\n  destroy(id) {}\n}\n",
          "testCode": "const store = new SessionStore({ idleMs: 100, absoluteMs: 1000 });\nconst id = store.create('u1', 0);\ncheck(store.get(id, 50), 'u1', 'valid inside the idle window');\ncheck(store.get(id, 140), 'u1', 'activity extends the idle window');\ncheck(store.get(id, 300), null, 'expires after idling too long');\nconst busy = store.create('u2', 0);\nfor (let t = 90; t <= 990; t += 90) store.get(busy, t);\ncheck(store.get(busy, 1010), null, 'absolute timeout wins even for an active session');\nconst gone = store.create('u3', 0);\nstore.destroy(gone);\ncheck(store.get(gone, 1), null, 'destroyed sessions are gone');\ncheck(store.create('u4', 0) !== store.create('u4', 0), true, 'ids are unique');\n",
          "hint": "Store `{ userId, created, lastSeen }` in a Map. In `get`, compare `now - lastSeen` with `idleMs` and `now - created` with `absoluteMs`, delete when either limit is reached, otherwise update `lastSeen`.",
          "solution": "class SessionStore {\n  constructor({ idleMs, absoluteMs }) {\n    this.idleMs = idleMs;\n    this.absoluteMs = absoluteMs;\n    this.sessions = new Map();\n  }\n  create(userId, now) {\n    const id = crypto.randomUUID();\n    this.sessions.set(id, { userId, created: now, lastSeen: now });\n    return id;\n  }\n  get(id, now) {\n    const s = this.sessions.get(id);\n    if (!s) return null;\n    if (now - s.lastSeen >= this.idleMs || now - s.created >= this.absoluteMs) {\n      this.sessions.delete(id);\n      return null;\n    }\n    s.lastSeen = now;\n    return s.userId;\n  }\n  destroy(id) {\n    this.sessions.delete(id);\n  }\n}"
        }
      ],
      "sectionEn": "Auth & Sessions"
    },
    {
      "slug": "node-24-error-handling",
      "titleEn": "Error Handling",
      "order": 24,
      "contentEn": "Two kinds of error need different handling:\n\n- **Operational errors** are expected at runtime: invalid input, a missing record, a timeout, a failed upstream call. Handle them and answer the client sensibly.\n- **Programmer errors** are bugs: `undefined is not a function`, a wrong argument. Do not \"handle\" them. Log, return a generic 500, and fix the code.\n\nPatterns:\n\n```js\nclass AppError extends Error {\n  constructor(message, status = 500, code = 'internal') { super(message); this.status = status; this.code = code; }\n}\nclass NotFoundError extends AppError { constructor(what) { super(`${what} not found`, 404, 'not_found'); } }\n\n// usecase: throw — don't touch res\nif (!user) throw new NotFoundError('User');\n\n// ONE place turns errors into responses\napp.use((err, req, res, next) => {\n  if (err instanceof AppError) return res.status(err.status).json({ error: { code: err.code, message: err.message } });\n  logger.error(err);\n  res.status(500).json({ error: { code: 'internal', message: 'Internal Server Error' } });\n});\n```\n\nRules: never swallow errors with an empty `catch`, add context with `new Error('msg', { cause: err })`, and **never send stack traces or SQL errors to clients**. `try/catch` catches an async error only if you `await` it inside the `try`.\n",
      "labs": [
        {
          "id": "node-24-error-handling-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Error Handling",
          "instructions": "Which error should be shown to the API client with its own message?",
          "starterCode": "",
          "options": [
            "`TypeError: Cannot read properties of undefined (reading 'id')`",
            "A `NotFoundError('Order 42')` thrown deliberately by a use case",
            "A raw database error containing the SQL statement",
            "A stack trace, to help the client debug"
          ],
          "answerIndex": 1,
          "explanation": "Deliberate operational errors carry a safe, intended message. Programmer and infrastructure errors can leak internals, so the client only sees a generic 500 while you log the details."
        },
        {
          "id": "node-24-error-handling-predict",
          "kind": "predict",
          "level": "intermediate",
          "title": "Predict: Error Handling",
          "instructions": "What does this program print? Write each printed line on its own line, then check against what real Node printed.",
          "starterCode": "",
          "snippet": "async function fail() {\n  throw new Error('boom');\n}\nprocess.on('unhandledRejection', (e) => console.log('unhandled:', e.message));\ntry {\n  fail();\n  console.log('not caught here');\n} catch (e) {\n  console.log('caught', e.message);\n}",
          "expectedOutput": [
            "not caught here",
            "unhandled: boom"
          ],
          "explanation": "`fail()` returns a rejected promise instead of throwing, and nothing awaits it, so the try block finishes normally and the catch never runs. The rejection is reported later as unhandled. `await fail()` would have been caught."
        },
        {
          "id": "node-24-error-handling-lab",
          "kind": "code",
          "level": "intermediate",
          "title": "Safe error responses",
          "instructions": "Write the classes `AppError(message, status = 500, code = 'internal')` (extends `Error`) and `NotFoundError(what)` (extends `AppError`, message `\"<what> not found\"`, status 404, code `'not_found'`). Then write `toResponse(err)` returning `{ status, body: { error: { code, message } } }`. An `AppError` uses its own values. **Any other error** must become status 500, code `'internal'`, message `'Internal Server Error'` so internals never leak.",
          "starterCode": "class AppError extends Error {}\nclass NotFoundError extends AppError {}\nfunction toResponse(err) {\n  return { status: 200, body: {} };\n}\n",
          "testCode": "const e = new NotFoundError('User 7');\ncheck(e instanceof AppError && e instanceof Error, true, 'NotFoundError inherits from AppError and Error');\ncheck(e.status, 404, 'status is 404');\ncheck(toResponse(e), { status: 404, body: { error: { code: 'not_found', message: 'User 7 not found' } } }, 'AppError becomes a safe response');\ncheck(toResponse(new AppError('Slow down', 429, 'rate_limited')), { status: 429, body: { error: { code: 'rate_limited', message: 'Slow down' } } }, 'custom status and code');\ncheck(toResponse(new TypeError('x is undefined')), { status: 500, body: { error: { code: 'internal', message: 'Internal Server Error' } } }, 'unknown errors are not leaked');\n",
          "hint": "Call `super(message)` in the constructors and store `status` and `code`. In `toResponse`, branch on `err instanceof AppError`; the fallback must not read `err.message`.",
          "solution": "class AppError extends Error {\n  constructor(message, status = 500, code = 'internal') {\n    super(message);\n    this.name = 'AppError';\n    this.status = status;\n    this.code = code;\n  }\n}\nclass NotFoundError extends AppError {\n  constructor(what) {\n    super(`${what} not found`, 404, 'not_found');\n    this.name = 'NotFoundError';\n  }\n}\nfunction toResponse(err) {\n  if (err instanceof AppError) {\n    return { status: err.status, body: { error: { code: err.code, message: err.message } } };\n  }\n  return { status: 500, body: { error: { code: 'internal', message: 'Internal Server Error' } } };\n}"
        }
      ],
      "sectionEn": "Errors & Files"
    },
    {
      "slug": "node-25-global-exception-handling",
      "titleEn": "Global Exception Handling",
      "order": 25,
      "contentEn": "Some errors escape every `try/catch`. Node exposes two last-chance hooks:\n\n```js\nprocess.on('unhandledRejection', (reason) => { logger.fatal({ err: reason }, 'unhandled rejection'); shutdown(1); });\nprocess.on('uncaughtException',  (err)    => { logger.fatal({ err }, 'uncaught exception');  shutdown(1); });\n```\n\nSince Node 15 an unhandled promise rejection **terminates the process** by default.\n\nKey principles:\n- After an `uncaughtException`, the process is in an **unknown state**. Do not carry on serving. Log it, finish in-flight work if you can within a short deadline, then **exit non-zero** and let a supervisor (systemd, Docker, Kubernetes, PM2) restart you.\n- These hooks are a **safety net** and a logging point, not a replacement for handling errors where they happen.\n- In Express, the central error middleware is the \"global handler\" for errors in requests; the process-level hooks cover everything else (timers, event emitters, background jobs).\n- Always attach `'error'` listeners to EventEmitters and sockets you create.\n",
      "labs": [
        {
          "id": "node-25-global-exception-handling-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Global Exception Handling",
          "instructions": "A global `uncaughtException` handler logs the error. What should it do next in production?",
          "starterCode": "",
          "options": [
            "Nothing, keep serving requests as before",
            "Retry the failed function in a loop",
            "Start a graceful shutdown and exit with a non-zero code so a supervisor restarts the process",
            "Call `process.exit(0)` immediately without logging"
          ],
          "answerIndex": 2,
          "explanation": "The program's state after an uncaught exception cannot be trusted. Exiting non-zero signals failure, and a supervisor gives you a clean process."
        }
      ],
      "sectionEn": "Errors & Files"
    },
    {
      "slug": "node-26-file-upload-streaming",
      "titleEn": "File Upload & Streaming",
      "order": 26,
      "contentEn": "Browsers upload files as `multipart/form-data`. Do not buffer them in memory. Use a streaming parser (`busboy`, `multer` with disk or stream storage) and treat every upload as hostile.\n\nChecklist:\n1. **Limits**: max file size, max number of files and fields (reject early, while streaming).\n2. **Check the real type**: inspect the first bytes (magic numbers: PNG `89 50 4E 47`, JPEG `FF D8 FF`, PDF `25 50 44 46`). The extension and the `Content-Type` header are chosen by the client and can lie.\n3. **Never use the client's filename as a path.** Generate your own (`randomUUID()`), which also prevents `../../etc/passwd` path traversal.\n4. Store **outside** the web root, or in object storage (S3 and friends). For big files, give the browser a **pre-signed URL** so it uploads directly.\n5. Scan for malware if files are shared with other users, and serve user content from a separate domain with `Content-Disposition: attachment` where possible.\n\nStreaming downloads: `pipeline(fs.createReadStream(path), res, cb)`, and support `Range` requests (status `206`) so video and resumable downloads work.\n",
      "labs": [
        {
          "id": "node-26-file-upload-streaming-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: File Upload & Streaming",
          "instructions": "A user uploads `invoice.pdf` whose first bytes are `89 50 4E 47`. What should the server conclude?",
          "starterCode": "",
          "options": [
            "It is a valid PDF, the extension says so",
            "It is really a PNG image with a misleading name, so reject it or handle it as a PNG",
            "The file is corrupted and should be repaired",
            "The Content-Type header must be correct"
          ],
          "answerIndex": 1,
          "explanation": "Those bytes are the PNG signature. Extensions and headers can be faked, so the content decides."
        },
        {
          "id": "node-26-file-upload-streaming-lab",
          "kind": "code",
          "level": "intermediate",
          "title": "Validate an upload",
          "instructions": "Write `validateUpload(file, { maxBytes })` where `file` is `{ name, size, bytes }` (`bytes` is an array with the first bytes of the file). Check in this order and return the first failure:\n\n1. `size` greater than `maxBytes` → `{ ok: false, reason: 'too_large' }`\n2. The magic bytes do not match any of PNG `[0x89,0x50,0x4e,0x47]` (ext `png`), JPEG `[0xff,0xd8,0xff]` (ext `jpg` or `jpeg`), PDF `[0x25,0x50,0x44,0x46]` (ext `pdf`) → `{ ok: false, reason: 'unsupported_type' }`\n3. The file extension (after the last dot, case-insensitive) does not belong to the detected type → `{ ok: false, reason: 'extension_mismatch' }`\n\nOtherwise return `{ ok: true, type }` with `type` one of `'png'`, `'jpeg'`, `'pdf'`.",
          "starterCode": "function validateUpload(file, { maxBytes }) {\n  return { ok: true, type: 'png' };\n}\n",
          "testCode": "const png = [0x89, 0x50, 0x4e, 0x47, 0x0d];\nconst jpg = [0xff, 0xd8, 0xff, 0xe0];\ncheck(validateUpload({ name: 'a.PNG', size: 10, bytes: png }, { maxBytes: 100 }), { ok: true, type: 'png' }, 'valid PNG, upper-case extension');\ncheck(validateUpload({ name: 'photo.jpeg', size: 10, bytes: jpg }, { maxBytes: 100 }), { ok: true, type: 'jpeg' }, 'valid JPEG');\ncheck(validateUpload({ name: 'a.png', size: 500, bytes: png }, { maxBytes: 100 }), { ok: false, reason: 'too_large' }, 'size is checked first');\ncheck(validateUpload({ name: 'a.txt', size: 5, bytes: [0x68, 0x69] }, { maxBytes: 100 }), { ok: false, reason: 'unsupported_type' }, 'unknown signature');\ncheck(validateUpload({ name: 'invoice.pdf', size: 5, bytes: png }, { maxBytes: 100 }), { ok: false, reason: 'extension_mismatch' }, 'PNG bytes with a .pdf name');\n",
          "hint": "Use `Array.prototype.every` to compare each signature byte with `file.bytes[i]`, then compare `file.name.split('.').pop().toLowerCase()` with the matched type's extension list.",
          "solution": "const SIGNATURES = [\n  { type: 'png', ext: ['png'], sig: [0x89, 0x50, 0x4e, 0x47] },\n  { type: 'jpeg', ext: ['jpg', 'jpeg'], sig: [0xff, 0xd8, 0xff] },\n  { type: 'pdf', ext: ['pdf'], sig: [0x25, 0x50, 0x44, 0x46] },\n];\nfunction validateUpload(file, { maxBytes }) {\n  if (file.size > maxBytes) return { ok: false, reason: 'too_large' };\n  const match = SIGNATURES.find((m) => m.sig.every((b, i) => file.bytes[i] === b));\n  if (!match) return { ok: false, reason: 'unsupported_type' };\n  const ext = file.name.split('.').pop().toLowerCase();\n  if (!match.ext.includes(ext)) return { ok: false, reason: 'extension_mismatch' };\n  return { ok: true, type: match.type };\n}"
        }
      ],
      "sectionEn": "Errors & Files"
    },
    {
      "slug": "node-27-rate-limiting",
      "titleEn": "Rate Limiting",
      "order": 27,
      "contentEn": "A rate limiter caps how often a client can call you, protecting against brute force, scraping and accidental overload.\n\nAlgorithms:\n- **Fixed window**: \"100 requests per minute\". Simple, but allows a burst of 200 around the window edge.\n- **Sliding window**: smoother, needs more bookkeeping.\n- **Token bucket**: a bucket refills at a steady rate and each request spends one token. It permits short bursts and enforces an average rate. The most common choice.\n\nDesign decisions:\n- **Key**: per IP, per user, per API key, or per route. Login endpoints deserve much stricter limits than reads.\n- **Response**: status `429 Too Many Requests` with a `Retry-After` header.\n- **Where**: in-memory counters only work for one process. With several instances share the counters in **Redis**.\n- **Behind a proxy or load balancer** the socket IP is the proxy. Configure `trust proxy` correctly, or everyone shares one limit (or an attacker spoofs `X-Forwarded-For`).\n",
      "labs": [
        {
          "id": "node-27-rate-limiting-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Rate Limiting",
          "instructions": "What advantage does a token bucket have over a fixed window counter?",
          "starterCode": "",
          "options": [
            "It needs no storage at all",
            "It allows short bursts while enforcing an average rate, and avoids the double burst at window boundaries",
            "It cannot be bypassed by changing IP address",
            "It works without any time source"
          ],
          "answerIndex": 1,
          "explanation": "Tokens accumulate up to the bucket capacity, so a quiet client can burst, but sustained traffic is limited to the refill rate. A fixed window resets abruptly and permits 2× the limit across a boundary."
        },
        {
          "id": "node-27-rate-limiting-lab",
          "kind": "code",
          "level": "intermediate",
          "title": "Token bucket limiter",
          "instructions": "Write `createLimiter({ capacity, refillPerSec })` returning `{ allow(key, nowMs) }`. Each key has its own bucket that starts full. Each call first adds `elapsedSeconds * refillPerSec` tokens (never above `capacity`), then if at least 1 token is available it spends 1 and returns `true`, otherwise it returns `false` without spending.",
          "starterCode": "function createLimiter({ capacity, refillPerSec }) {\n  return {\n    allow(key, nowMs) {\n      return true;\n    },\n  };\n}\n",
          "testCode": "const lim = createLimiter({ capacity: 2, refillPerSec: 1 });\ncheck([lim.allow('a', 0), lim.allow('a', 0), lim.allow('a', 0)], [true, true, false], 'a full bucket allows `capacity` requests, then blocks');\ncheck(lim.allow('a', 500), false, 'half a token is not enough');\ncheck(lim.allow('a', 1000), true, 'one full token has refilled');\ncheck(lim.allow('b', 0), true, 'other keys have their own bucket');\ncheck([lim.allow('a', 100000), lim.allow('a', 100000), lim.allow('a', 100000)], [true, true, false], 'refill never exceeds capacity');\n",
          "hint": "Keep `{ tokens, last }` per key. On every call add `(now - last) / 1000 * refillPerSec`, clamp with `Math.min(capacity, ...)`, update `last`, then spend a token only if you have at least one.",
          "solution": "function createLimiter({ capacity, refillPerSec }) {\n  const buckets = new Map();\n  return {\n    allow(key, nowMs) {\n      let b = buckets.get(key);\n      if (!b) {\n        b = { tokens: capacity, last: nowMs };\n        buckets.set(key, b);\n      }\n      const elapsed = (nowMs - b.last) / 1000;\n      b.tokens = Math.min(capacity, b.tokens + elapsed * refillPerSec);\n      b.last = nowMs;\n      if (b.tokens >= 1) {\n        b.tokens -= 1;\n        return true;\n      }\n      return false;\n    },\n  };\n}"
        }
      ],
      "sectionEn": "Hardening"
    },
    {
      "slug": "node-28-cors",
      "titleEn": "CORS",
      "order": 28,
      "contentEn": "Browsers enforce the **same-origin policy**: JavaScript on `https://app.example` may not read responses from `https://api.example` unless the API opts in. **CORS** (Cross-Origin Resource Sharing) is that opt-in, expressed in response headers.\n\n```text\nRequest   Origin: https://app.example\nResponse  Access-Control-Allow-Origin: https://app.example\n          Vary: Origin\n```\n\nFacts to keep straight:\n- CORS is enforced **by the browser only**. `curl`, servers and mobile apps ignore it, so it is **not** an authentication or firewall mechanism.\n- \"Non-simple\" requests (JSON `Content-Type`, `Authorization` header, methods like `PUT`/`DELETE`) trigger a **preflight**: an `OPTIONS` request the server must answer with `Access-Control-Allow-Methods` and `Access-Control-Allow-Headers`.\n- With cookies (`credentials: 'include'`), the server must echo a **specific origin** and send `Access-Control-Allow-Credentials: true`. The wildcard `*` is not allowed.\n- When the allowed origin varies per request, send `Vary: Origin` so caches do not serve one origin's headers to another.\n- Reflecting any `Origin` header back with credentials enabled is a serious vulnerability. Use an allow-list.\n",
      "labs": [
        {
          "id": "node-28-cors-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: CORS",
          "instructions": "Does CORS stop someone from calling your API with curl and a stolen cookie?",
          "starterCode": "",
          "options": [
            "Yes, the server rejects requests from other origins",
            "Yes, but only when `Access-Control-Allow-Origin` is `*`",
            "No, CORS is enforced by browsers; it controls whether web pages may read responses, not who can send requests",
            "No, but it blocks them when `Access-Control-Allow-Credentials` is true"
          ],
          "answerIndex": 2,
          "explanation": "Non-browser clients ignore CORS entirely. Protect the API with authentication, authorization and rate limiting."
        },
        {
          "id": "node-28-cors-lab",
          "kind": "code",
          "level": "intermediate",
          "title": "Allow-list CORS headers",
          "instructions": "Write `corsHeaders(origin, { allowed, credentials })`. If `origin` is in the `allowed` array, return an object with `'Access-Control-Allow-Origin'` set to that exact origin, `'Vary'` set to `'Origin'`, and, only when `credentials` is true, `'Access-Control-Allow-Credentials'` set to `'true'`. If the origin is missing or not allowed, return an empty object `{}`. Never return `*`.",
          "starterCode": "function corsHeaders(origin, { allowed, credentials }) {\n  return {};\n}\n",
          "testCode": "const allowed = ['https://app.example', 'http://localhost:3000'];\ncheck(corsHeaders('https://app.example', { allowed, credentials: false }), { 'Access-Control-Allow-Origin': 'https://app.example', Vary: 'Origin' }, 'allowed origin is echoed with Vary');\ncheck(corsHeaders('http://localhost:3000', { allowed, credentials: true }), { 'Access-Control-Allow-Origin': 'http://localhost:3000', Vary: 'Origin', 'Access-Control-Allow-Credentials': 'true' }, 'credentials header only when enabled');\ncheck(corsHeaders('https://evil.example', { allowed, credentials: true }), {}, 'unknown origin gets nothing');\ncheck(corsHeaders(undefined, { allowed, credentials: false }), {}, 'no Origin header gets nothing');\n",
          "hint": "Return `{}` early when there is no origin or it is not in `allowed`. Build the header object next, and add the credentials header only when the flag is true.",
          "solution": "function corsHeaders(origin, { allowed, credentials }) {\n  if (!origin || !allowed.includes(origin)) return {};\n  const headers = { 'Access-Control-Allow-Origin': origin, Vary: 'Origin' };\n  if (credentials) headers['Access-Control-Allow-Credentials'] = 'true';\n  return headers;\n}"
        }
      ],
      "sectionEn": "Hardening"
    },
    {
      "slug": "node-29-security-best-practices",
      "titleEn": "Security Best Practices",
      "order": 29,
      "contentEn": "Most real attacks use a short list of mistakes (see the OWASP Top 10). The habits that prevent them:\n\n- **Injection**: never build SQL, shell commands or queries from strings. Use **parameterized queries** and argument arrays (`db.query('SELECT * FROM users WHERE id = $1', [id])`).\n- **XSS**: escape output for its context, prefer frameworks that escape by default, and send a **Content-Security-Policy**. Never `innerHTML` untrusted text.\n- **Authentication**: strong password hashing, rate limits, MFA where possible, HttpOnly cookies.\n- **Authorization**: check on the **server** for every request and object (no \"hidden button\" security). Beware IDOR: `/orders/42` must check that order 42 belongs to the caller.\n- **Secrets**: environment variables or a secret manager, never in git. Rotate them. Do not log them.\n- **Dependencies**: `npm audit`, lockfiles, review new packages, keep Node updated.\n- **Transport and headers**: HTTPS everywhere, `helmet()` for secure headers.\n- **Least privilege**: the database user and the cloud role get only the permissions they need.\n- **SSRF**: if the server fetches user-supplied URLs, restrict hosts and block internal addresses.\n",
      "labs": [
        {
          "id": "node-29-security-best-practices-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Security Best Practices",
          "instructions": "What actually prevents SQL injection?",
          "starterCode": "",
          "options": [
            "Removing quote characters from user input",
            "Hiding database error messages",
            "Passing user values as parameters, so they are never parsed as SQL",
            "Making the input uppercase"
          ],
          "answerIndex": 2,
          "explanation": "With parameterized queries the SQL text and the values travel separately, so input can never change the query structure. Blacklists and escaping by hand miss cases."
        },
        {
          "id": "node-29-security-best-practices-lab",
          "kind": "code",
          "level": "intermediate",
          "title": "Escape HTML",
          "instructions": "Write `escapeHtml(text)` that makes untrusted text safe to place inside HTML. Replace `&` with `&amp;`, `<` with `&lt;`, `>` with `&gt;`, `\"` with `&quot;` and `'` with `&#39;`. Be careful about the order (`&` first), or you will escape your own replacements.",
          "starterCode": "function escapeHtml(text) {\n  return text;\n}\n",
          "testCode": "check(escapeHtml('<script>alert(1)</script>'), '&lt;script&gt;alert(1)&lt;/script&gt;', 'escapes tags');\ncheck(escapeHtml('a & b'), 'a &amp; b', 'escapes ampersands');\ncheck(escapeHtml('\"x\" & \\'y\\''), '&quot;x&quot; &amp; &#39;y&#39;', 'escapes quotes');\ncheck(escapeHtml('&lt;'), '&amp;lt;', 'does not double-decode, escapes the ampersand first');\ncheck(escapeHtml(42), '42', 'accepts non-strings');\n",
          "hint": "Chain `.replace` calls with global regular expressions, and do the `&` replacement first so the entities you add are not escaped again.",
          "solution": "function escapeHtml(text) {\n  return String(text)\n    .replace(/&/g, '&amp;')\n    .replace(/</g, '&lt;')\n    .replace(/>/g, '&gt;')\n    .replace(/\"/g, '&quot;')\n    .replace(/'/g, '&#39;');\n}"
        }
      ],
      "sectionEn": "Hardening"
    },
    {
      "slug": "node-30-input-validation",
      "titleEn": "Input Validation",
      "order": 30,
      "contentEn": "**Never trust input**: bodies, query strings, headers, path parameters, uploaded files, even data from other services. Validate at the boundary (the controller), once, and give the rest of the code typed, trusted values.\n\nPrinciples:\n- **Allow-list, don't block-list.** Define what is valid; reject everything else.\n- **Check type, shape, range and length.** Query-string values are always strings, so `?page=2` gives `\"2\"`. Coerce explicitly.\n- **Normalise** (`trim`, lower-case emails) before comparing or storing.\n- **Drop unknown fields** so a client cannot set `isAdmin: true` (mass assignment).\n- Return **all** field errors at once in a consistent shape, with status `400` or `422`.\n- Validation is **not** escaping: still use parameterized queries and output encoding.\n\nUse a schema library (Zod, Valibot, Joi) so rules live in one declarative place:\n\n```ts\nconst Signup = z.object({ email: z.string().trim().toLowerCase().email(), password: z.string().min(8) });\nconst input = Signup.parse(req.body);   // throws a ZodError → 400\n```\n",
      "labs": [
        {
          "id": "node-30-input-validation-quiz",
          "kind": "quiz",
          "level": "beginner",
          "title": "Check: Input Validation",
          "instructions": "A client sends `{ \"email\": \"a@b.co\", \"password\": \"longenough\", \"isAdmin\": true }` to a signup endpoint. What should validation do?",
          "starterCode": "",
          "options": [
            "Pass `isAdmin` through, since the client sent it",
            "Drop (or reject) unknown fields so only the declared fields reach the database",
            "Convert `isAdmin` to a string",
            "Ignore validation and rely on the database defaults"
          ],
          "answerIndex": 1,
          "explanation": "Copying whatever the client sends into a model is mass assignment, a common privilege-escalation bug. Only declared, validated fields should be used."
        },
        {
          "id": "node-30-input-validation-lab",
          "kind": "code",
          "level": "beginner",
          "title": "Validate a signup body",
          "instructions": "Write `validateSignup(input)`. It returns `{ ok: true, value }` or `{ ok: false, errors }` where `errors` maps a field name to a message string.\n\n- `email`: must be a string matching `^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$` after trimming. The value is stored trimmed and lower-cased.\n- `password`: must be a string of at least 8 characters.\n- `age` (optional): when present it must be an integer from 13 to 120. A numeric string like `\"30\"` is accepted and converted to a number.\n- Any other field is dropped from `value`. Collect **all** errors, not only the first.",
          "starterCode": "function validateSignup(input) {\n  return { ok: true, value: input };\n}\n",
          "testCode": "check(validateSignup({ email: '  Ann@Example.com ', password: 'secret123', age: '30', isAdmin: true }), { ok: true, value: { email: 'ann@example.com', password: 'secret123', age: 30 } }, 'normalises, coerces age and drops unknown fields');\ncheck(validateSignup({ email: 'bad', password: 'short' }), { ok: false, errors: { email: 'Enter a valid email', password: 'Use at least 8 characters' } }, 'reports every error at once');\ncheck(validateSignup({ email: 'a@b.co', password: 'longenough', age: 12 }).errors, { age: 'Age must be a whole number from 13 to 120' }, 'age below 13 is rejected');\ncheck(validateSignup({ email: 'a@b.co', password: 'longenough', age: 20.5 }).ok, false, 'age must be an integer');\ncheck(validateSignup({ email: 'a@b.co', password: 'longenough' }), { ok: true, value: { email: 'a@b.co', password: 'longenough' } }, 'age is optional');\n",
          "hint": "Build `value` and `errors` objects field by field. For age, convert numeric strings with `Number(...)` before checking `Number.isInteger` and the range. Return `ok: false` when `errors` has any keys.",
          "solution": "function validateSignup(input) {\n  const errors = {};\n  const value = {};\n  const email = typeof input.email === 'string' ? input.email.trim() : '';\n  if (/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) value.email = email.toLowerCase();\n  else errors.email = 'Enter a valid email';\n  if (typeof input.password === 'string' && input.password.length >= 8) value.password = input.password;\n  else errors.password = 'Use at least 8 characters';\n  if (input.age !== undefined) {\n    const age = typeof input.age === 'string' && input.age.trim() !== '' ? Number(input.age) : input.age;\n    if (Number.isInteger(age) && age >= 13 && age <= 120) value.age = age;\n    else errors.age = 'Age must be a whole number from 13 to 120';\n  }\n  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, value };\n}"
        }
      ],
      "sectionEn": "Hardening"
    },
    {
      "slug": "node-31-caching-with-redis",
      "titleEn": "Caching with Redis",
      "order": 31,
      "contentEn": "A cache keeps a copy of expensive-to-get data somewhere fast. **Redis** is an in-memory data store commonly used for it, shared by all your app instances.\n\nThe standard pattern is **cache-aside**:\n\n```js\nasync function getUser(id) {\n  const hit = await redis.get(`user:${id}`);\n  if (hit) return JSON.parse(hit);\n  const user = await db.findUser(id);                       // slow path\n  await redis.set(`user:${id}`, JSON.stringify(user), { EX: 300 });  // expire in 5 minutes\n  return user;\n}\n```\n\nWhat to get right:\n- **Always set a TTL** so stale or abandoned keys disappear.\n- **Invalidate on write** (delete or update the key when the record changes). Cache invalidation is genuinely hard: choose a TTL you can live with being stale.\n- **Cache stampede**: when a hot key expires, many requests hit the database together. Use a short lock, request coalescing, or jittered TTLs.\n- Use clear **key names** (`user:42:profile`), and set a **memory limit and eviction policy** (`allkeys-lru`).\n- Redis is also used for sessions, rate limiting, locks and pub/sub, but it is not your source of truth unless you have configured persistence on purpose.\n",
      "labs": [
        {
          "id": "node-31-caching-with-redis-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Caching with Redis",
          "instructions": "In the cache-aside pattern, what happens on a cache miss?",
          "starterCode": "",
          "options": [
            "The request fails with a 404",
            "The app reads from the database, stores the result in the cache with a TTL, then returns it",
            "The cache fetches the data itself and the app never talks to the database",
            "The app clears the whole cache"
          ],
          "answerIndex": 1,
          "explanation": "With cache-aside the application owns the logic: check the cache, fall back to the source of truth on a miss, and populate the cache for next time."
        },
        {
          "id": "node-31-caching-with-redis-lab",
          "kind": "code",
          "level": "intermediate",
          "title": "Build an LRU cache",
          "instructions": "Write the class `LRUCache` with `constructor(capacity)`, `get(key)` and `set(key, value)`. When more than `capacity` keys are stored, remove the **least recently used** one. Both `get` (for an existing key) and `set` count as a use. `get` returns `undefined` for a missing key. Hint: a `Map` remembers insertion order.",
          "starterCode": "class LRUCache {\n  constructor(capacity) {}\n  get(key) { return undefined; }\n  set(key, value) {}\n}\n",
          "testCode": "const c = new LRUCache(2);\nc.set('a', 1);\nc.set('b', 2);\ncheck(c.get('a'), 1, 'returns a stored value');\nc.set('c', 3);\ncheck(c.get('b'), undefined, 'evicts the least recently used key (b)');\ncheck([c.get('a'), c.get('c')], [1, 3], 'keeps the recently used keys');\nc.set('a', 10);\ncheck(c.get('a'), 10, 'set overwrites an existing key');\nc.set('d', 4);\ncheck(c.get('c'), undefined, 'a get or set refreshes recency, so c was now the oldest');\n",
          "hint": "On every `get` and `set`, delete the key and insert it again so it moves to the end of the Map. When the size exceeds the capacity, delete the first key from `map.keys()`.",
          "solution": "class LRUCache {\n  constructor(capacity) {\n    this.capacity = capacity;\n    this.map = new Map();\n  }\n  get(key) {\n    if (!this.map.has(key)) return undefined;\n    const value = this.map.get(key);\n    this.map.delete(key);\n    this.map.set(key, value);\n    return value;\n  }\n  set(key, value) {\n    if (this.map.has(key)) this.map.delete(key);\n    this.map.set(key, value);\n    if (this.map.size > this.capacity) {\n      this.map.delete(this.map.keys().next().value);\n    }\n  }\n}"
        }
      ],
      "sectionEn": "Data & Background Work"
    },
    {
      "slug": "node-32-connection-pooling",
      "titleEn": "Connection Pooling",
      "order": 32,
      "contentEn": "Opening a database connection is slow (TCP, TLS, authentication) and databases allow only a limited number of them. A **connection pool** keeps a few connections open and lends them out.\n\n```js\nconst pool = new Pool({ max: 10, idleTimeoutMillis: 30_000, connectionTimeoutMillis: 2_000 });\n\nconst { rows } = await pool.query('SELECT 1');        // acquire + release done for you\n\nconst client = await pool.connect();                  // manual: you must release\ntry { await client.query('BEGIN'); /* ... */ await client.query('COMMIT'); }\ncatch (e) { await client.query('ROLLBACK'); throw e; }\nfinally { client.release(); }                         // ALWAYS\n```\n\nThings that go wrong:\n- **Leaked connections**: forgetting `release()` (usually on an error path) slowly empties the pool, and then every request waits and times out.\n- **Pool size**: bigger is not faster. Total connections across all app instances must stay below the database's limit (`max_connections`). Start small (10 or so per instance).\n- **Waiting**: when the pool is exhausted, requests queue. Set a timeout so they fail fast instead of piling up.\n- Serverless functions and many instances can exhaust a database quickly. Use an external pooler such as PgBouncer.\n",
      "labs": [
        {
          "id": "node-32-connection-pooling-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Connection Pooling",
          "instructions": "Requests start hanging after a few hours and the database shows plenty of idle capacity. A likely cause in the app?",
          "starterCode": "",
          "options": [
            "The database ran out of disk space",
            "An error path forgot `client.release()`, so the pool slowly ran out of connections",
            "The pool size is too small for TLS",
            "Node's event loop stopped"
          ],
          "answerIndex": 1,
          "explanation": "A leaked client is never returned, so the pool's connections are all \"in use\". New requests wait for one and time out. Always release in `finally`."
        },
        {
          "id": "node-32-connection-pooling-lab",
          "kind": "code",
          "level": "intermediate",
          "title": "Write a connection pool",
          "instructions": "Write `createPool({ max, create })`. `create()` makes a new resource (it may be a plain function). Return an object with:\n\n- `acquire()` (async): reuse an idle resource if any, else create a new one while fewer than `max` exist, else wait until another caller releases one.\n- `release(resource)`: hand the resource to the oldest waiting caller, or put it back in the idle list.\n- `stats()` returns `{ total, idle, waiting }`.",
          "starterCode": "function createPool({ max, create }) {\n  return {\n    async acquire() {},\n    release(resource) {},\n    stats() { return { total: 0, idle: 0, waiting: 0 }; },\n  };\n}\n",
          "testCode": "let made = 0;\nconst pool = createPool({ max: 2, create: () => ({ id: ++made }) });\n(async () => {\n  const a = await pool.acquire();\n  const b = await pool.acquire();\n  check([a.id, b.id], [1, 2], 'creates resources up to max');\n  let third = null;\n  const waiting = pool.acquire().then((r) => { third = r; });\n  check(pool.stats().waiting, 1, 'a third caller has to wait');\n  pool.release(a);\n  await waiting;\n  check(third.id, 1, 'a released resource goes to the waiting caller');\n  check(made, 2, 'never creates more than max');\n  pool.release(b);\n  pool.release(third);\n  check(pool.stats(), { total: 2, idle: 2, waiting: 0 }, 'released resources return to the idle list');\n})().catch((e) => check(e.message, 'no error', 'tests ran without throwing'));\n",
          "hint": "Keep an `idle` array, a `waiters` array of promise `resolve` functions, and a `total` counter. In `acquire`, check idle first, then `total < max`, otherwise return a promise whose `resolve` you push to `waiters`.",
          "solution": "function createPool({ max, create }) {\n  const idle = [];\n  const waiters = [];\n  let total = 0;\n  return {\n    async acquire() {\n      if (idle.length) return idle.pop();\n      if (total < max) {\n        total++;\n        return create();\n      }\n      return new Promise((resolve) => waiters.push(resolve));\n    },\n    release(resource) {\n      const next = waiters.shift();\n      if (next) next(resource);\n      else idle.push(resource);\n    },\n    stats() {\n      return { total, idle: idle.length, waiting: waiters.length };\n    },\n  };\n}"
        }
      ],
      "sectionEn": "Data & Background Work"
    },
    {
      "slug": "node-33-database-transactions",
      "titleEn": "Database Transactions",
      "order": 33,
      "contentEn": "A **transaction** groups several statements into one all-or-nothing unit. Databases give it the **ACID** guarantees: **A**tomic (all or none), **C**onsistent (rules hold), **I**solated (concurrent transactions do not see each other's half-done work), **D**urable (committed data survives a crash).\n\nClassic example: moving money.\n\n```sql\nBEGIN;\nUPDATE accounts SET balance = balance - 100 WHERE id = 1;\nUPDATE accounts SET balance = balance + 100 WHERE id = 2;\nCOMMIT;            -- or ROLLBACK; if anything failed\n```\n\nPractical rules:\n- Wrap **related writes** in one transaction; do not wrap unrelated work.\n- Keep transactions **short**. Do not call external APIs or wait for user input inside one, because locks are held until you commit.\n- Always `ROLLBACK` on error and **release the connection** in `finally`.\n- Isolation levels (`READ COMMITTED`, `REPEATABLE READ`, `SERIALIZABLE`) trade safety for concurrency. Higher levels may fail with a serialization error, and you should **retry**.\n- Two transactions locking rows in opposite order cause a **deadlock**. The database aborts one, so lock in a consistent order.\n",
      "labs": [
        {
          "id": "node-33-database-transactions-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Database Transactions",
          "instructions": "In a transfer, the debit succeeded but the credit threw an error. What should the code do?",
          "starterCode": "",
          "options": [
            "Commit anyway and fix it manually later",
            "Roll back the transaction so the debit is undone, then rethrow the error",
            "Retry only the credit without rolling back",
            "Ignore the error, since the debit is already stored"
          ],
          "answerIndex": 1,
          "explanation": "Atomicity means the two updates succeed together or not at all. Rolling back restores the state before BEGIN."
        },
        {
          "id": "node-33-database-transactions-lab",
          "kind": "code",
          "level": "intermediate",
          "title": "Write withTransaction",
          "instructions": "Write `async withTransaction(db, fn)`. It gets a transaction with `const tx = await db.begin()`, runs `await fn(tx)`, then `await tx.commit()` and returns what `fn` returned. If `fn` or the commit throws, call `await tx.rollback()` and rethrow the same error. In every case, call `tx.release()` at the end.",
          "starterCode": "async function withTransaction(db, fn) {\n  const tx = await db.begin();\n  return fn(tx);\n}\n",
          "testCode": "const log = [];\nconst db = { begin: async () => ({ commit: async () => log.push('commit'), rollback: async () => log.push('rollback'), release: () => log.push('release') }) };\n(async () => {\n  const value = await withTransaction(db, async () => 42);\n  check(value, 42, 'returns the callback result');\n  check(log, ['commit', 'release'], 'commits, then releases');\n  log.length = 0;\n  let message = null;\n  try {\n    await withTransaction(db, async () => { throw new Error('debit failed'); });\n  } catch (e) {\n    message = e.message;\n  }\n  check(message, 'debit failed', 'rethrows the original error');\n  check(log, ['rollback', 'release'], 'rolls back, then releases');\n})().catch((e) => check(e.message, 'no error', 'tests ran without throwing'));\n",
          "hint": "Use try / catch / finally: commit at the end of `try`, rollback and rethrow in `catch`, release in `finally`.",
          "solution": "async function withTransaction(db, fn) {\n  const tx = await db.begin();\n  try {\n    const result = await fn(tx);\n    await tx.commit();\n    return result;\n  } catch (err) {\n    await tx.rollback();\n    throw err;\n  } finally {\n    tx.release();\n  }\n}"
        }
      ],
      "sectionEn": "Data & Background Work"
    },
    {
      "slug": "node-34-background-jobs",
      "titleEn": "Background Jobs",
      "order": 34,
      "contentEn": "Anything slow, unreliable or not needed for the response should leave the request: sending email, resizing images, generating reports, calling flaky third parties, scheduled cleanups.\n\nOptions:\n- **A job queue** (BullMQ on Redis, pg-boss on Postgres, SQS): the web process enqueues a job, **workers** process it separately and can be scaled independently.\n- **Scheduled jobs** (cron, a scheduler service) for time-based work.\n- Never rely on \"fire and forget\" inside the web process: it dies with the process and loses the work.\n\nA job system needs these properties:\n- **Idempotent jobs**: they may run twice (retries, crashes), so running twice must be harmless. Use unique job ids or \"already processed\" checks.\n- **Retries with exponential backoff and jitter** (1s, 2s, 4s, …) and a maximum.\n- A **dead-letter** place for jobs that keep failing, with an alert.\n- **Concurrency limits** so a worker cannot overwhelm the database.\n- **Visibility**: queue length, age of the oldest job, failure rate.\n",
      "labs": [
        {
          "id": "node-34-background-jobs-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Background Jobs",
          "instructions": "A job that charges a card is retried after a worker crashed mid-way. What protects the customer from a double charge?",
          "starterCode": "",
          "options": [
            "Never retry payment jobs",
            "Making the job idempotent, for example with an idempotency key the payment provider and your database both check",
            "Running the job twice on purpose",
            "Increasing the retry delay"
          ],
          "answerIndex": 1,
          "explanation": "Retries are essential for reliability, so the work itself must tolerate running more than once. Idempotency keys make the second run a no-op."
        },
        {
          "id": "node-34-background-jobs-lab",
          "kind": "code",
          "level": "intermediate",
          "title": "Retry with backoff",
          "instructions": "Write `async retry(fn, { retries, baseMs }, sleep)`. It calls `fn(attempt)` where `attempt` starts at 0. If it succeeds, return the result. If it throws and fewer than `retries` retries have been used, wait `baseMs * 2 ** attempt` by calling `await sleep(ms)` and try again. After the last allowed retry fails, rethrow the last error. (`sleep` is passed in so the tests do not really wait.)",
          "starterCode": "async function retry(fn, { retries, baseMs }, sleep) {\n  return fn(0);\n}\n",
          "testCode": "(async () => {\n  const delays = [];\n  const sleep = async (ms) => { delays.push(ms); };\n  const flaky = async (attempt) => { if (attempt < 2) throw new Error('fail' + attempt); return 'ok'; };\n  check(await retry(flaky, { retries: 3, baseMs: 100 }, sleep), 'ok', 'returns the first success');\n  check(delays, [100, 200], 'waits 100 then 200 ms (exponential backoff)');\n  delays.length = 0;\n  let message = null;\n  try {\n    await retry(async (attempt) => { throw new Error('fail' + attempt); }, { retries: 2, baseMs: 100 }, sleep);\n  } catch (e) {\n    message = e.message;\n  }\n  check(message, 'fail2', 'rethrows the last error after the retries run out');\n  check(delays, [100, 200], 'only `retries` waits happen');\n})().catch((e) => check(e.message, 'no error', 'tests ran without throwing'));\n",
          "hint": "Loop forever with try/catch. In the catch block, rethrow when `attempt >= retries`; otherwise `await sleep(baseMs * 2 ** attempt)` and increment `attempt`.",
          "solution": "async function retry(fn, { retries, baseMs }, sleep) {\n  let attempt = 0;\n  for (;;) {\n    try {\n      return await fn(attempt);\n    } catch (err) {\n      if (attempt >= retries) throw err;\n      await sleep(baseMs * 2 ** attempt);\n      attempt++;\n    }\n  }\n}"
        }
      ],
      "sectionEn": "Data & Background Work"
    },
    {
      "slug": "node-35-message-queues",
      "titleEn": "Message Queues",
      "order": 35,
      "contentEn": "A message queue (RabbitMQ, SQS, Kafka, Redis streams) decouples a **producer** from a **consumer** in time and speed. The producer drops a message and moves on; consumers process it when they can.\n\nDelivery guarantees:\n- **At-most-once**: may lose messages, never duplicates.\n- **At-least-once**: never loses, **may duplicate**. This is the usual default.\n- **Exactly-once** end to end is essentially a myth; build **idempotent consumers** on top of at-least-once.\n\nHow at-least-once works: a consumer **receives** a message (it becomes invisible for a **visibility timeout**), processes it, then **acks** it. If it crashes before the ack, the message reappears and is delivered again. Messages that keep failing go to a **dead-letter queue**.\n\nOther things to decide: ordering (Kafka orders within a partition; SQS standard queues do not guarantee order), prefetch/concurrency, message size, retention, and how to handle **poison messages** that always crash the consumer.\n\nQueue vs topic: a queue gives each message to **one** consumer (work sharing); a topic or stream delivers it to **every** subscriber group (events).\n",
      "labs": [
        {
          "id": "node-35-message-queues-quiz",
          "kind": "quiz",
          "level": "advanced",
          "title": "Check: Message Queues",
          "instructions": "A consumer processes a message but crashes just before sending the ack. What happens on an at-least-once queue?",
          "starterCode": "",
          "options": [
            "The message is lost",
            "The message becomes visible again and is delivered a second time, so the consumer must be idempotent",
            "The broker commits the work on the consumer's behalf",
            "The queue stops accepting new messages"
          ],
          "answerIndex": 1,
          "explanation": "Without an ack the broker assumes the work failed and redelivers after the visibility timeout. That is what gives at-least-once delivery, and it is why duplicates must be harmless."
        },
        {
          "id": "node-35-message-queues-lab",
          "kind": "code",
          "level": "advanced",
          "title": "Queue with a visibility timeout",
          "instructions": "Write the class `Queue` with `constructor({ visibilityMs })`, `send(body)`, `receive(now)` and `ack(id)`.\n\n- `send` appends a message with a unique numeric id (1, 2, 3, …).\n- `receive(now)` returns `{ id, body }` of the oldest message that is currently visible and hides it until `now + visibilityMs`. It returns `null` if none is visible.\n- `ack(id)` deletes the message for good. An un-acked message becomes visible again after its timeout.",
          "starterCode": "class Queue {\n  constructor({ visibilityMs }) {}\n  send(body) {}\n  receive(now) { return null; }\n  ack(id) {}\n}\n",
          "testCode": "const q = new Queue({ visibilityMs: 100 });\nq.send('a');\nq.send('b');\nconst r1 = q.receive(0);\nconst r2 = q.receive(0);\ncheck([r1.body, r2.body], ['a', 'b'], 'messages are delivered oldest first');\ncheck(q.receive(0), null, 'received messages are hidden');\ncheck(q.receive(50), null, 'still hidden before the timeout');\ncheck(q.receive(100).body, 'a', 'an un-acked message is redelivered after the timeout');\nq.ack(r2.id);\nq.ack(r1.id);\ncheck(q.receive(1000), null, 'acked messages are gone for good');\n",
          "hint": "Keep each message as `{ id, body, visibleAt }`. `receive` picks the first with `visibleAt <= now` and pushes its `visibleAt` forward. `ack` removes it from the array.",
          "solution": "class Queue {\n  constructor({ visibilityMs }) {\n    this.visibilityMs = visibilityMs;\n    this.items = [];\n    this.nextId = 0;\n  }\n  send(body) {\n    this.items.push({ id: ++this.nextId, body, visibleAt: 0 });\n  }\n  receive(now) {\n    const msg = this.items.find((m) => m.visibleAt <= now);\n    if (!msg) return null;\n    msg.visibleAt = now + this.visibilityMs;\n    return { id: msg.id, body: msg.body };\n  }\n  ack(id) {\n    const i = this.items.findIndex((m) => m.id === id);\n    if (i >= 0) this.items.splice(i, 1);\n  }\n}"
        }
      ],
      "sectionEn": "Data & Background Work"
    },
    {
      "slug": "node-36-websockets",
      "titleEn": "WebSockets",
      "order": 36,
      "contentEn": "HTTP is request/response: the client always asks first. A **WebSocket** upgrades one HTTP connection into a persistent, **full-duplex** channel where either side can send at any time, ideal for chat, live dashboards, collaborative editing and games.\n\n```js\n// server (ws library)\nwss.on('connection', (socket, req) => {\n  socket.on('message', (data) => broadcast(data));\n  socket.on('close', () => cleanup());\n});\n```\n\nWhat production needs:\n- **Authenticate during the handshake** (cookie or a short-lived ticket). Avoid long-lived tokens in the URL, since URLs get logged.\n- **Heartbeats**: ping/pong to detect dead connections, because a silently dropped client otherwise stays \"connected\" for minutes.\n- **Reconnect on the client** with exponential backoff and jitter, and resume from the last seen event id.\n- **Backpressure**: a slow client lets `bufferedAmount` grow. Drop or disconnect slow consumers.\n- **Message shape**: JSON with a `type` field and a version, validated like any other input.\n- **Scaling out**: a message sent to one server instance does not reach clients on another. Use **Redis pub/sub** (or a broker) between instances, and sticky routing or a stateless design for the upgrade.\n",
      "labs": [
        {
          "id": "node-36-websockets-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: WebSockets",
          "instructions": "You run two server instances. A user connected to instance A sends a chat message. Users connected to instance B never see it. Why, and what fixes it?",
          "starterCode": "",
          "options": [
            "WebSockets only work with one server; switch to polling",
            "Each instance only knows its own connections; publish messages through a shared channel such as Redis pub/sub so every instance can forward them",
            "The browser must connect to both instances at once",
            "The load balancer should drop the connection after each message"
          ],
          "answerIndex": 1,
          "explanation": "Connection state lives in the memory of one process. Cross-instance broadcast needs a shared message bus."
        },
        {
          "id": "node-36-websockets-lab",
          "kind": "code",
          "level": "intermediate",
          "title": "Chat room broadcast",
          "instructions": "Write `createRoom()` returning `{ join(id, send), leave(id), broadcast(fromId, message), size() }`. `join` registers a member with a `send(message)` function. `broadcast` calls `send(message)` for **every member except** `fromId`. `leave` removes a member. `size()` returns the member count. Calling `leave` for an unknown id must not throw.",
          "starterCode": "function createRoom() {\n  return {\n    join(id, send) {},\n    leave(id) {},\n    broadcast(fromId, message) {},\n    size() { return 0; },\n  };\n}\n",
          "testCode": "const room = createRoom();\nconst got = { a: [], b: [], c: [] };\nroom.join('a', (m) => got.a.push(m));\nroom.join('b', (m) => got.b.push(m));\nroom.join('c', (m) => got.c.push(m));\nroom.broadcast('a', 'hi');\ncheck(got, { a: [], b: ['hi'], c: ['hi'] }, 'everyone except the sender receives it');\nroom.leave('b');\nroom.leave('zzz');\nroom.broadcast('c', 'again');\ncheck(got, { a: ['again'], b: ['hi'], c: ['hi'] }, 'members who left stop receiving');\ncheck(room.size(), 2, 'size counts the current members');\n",
          "hint": "Store members in a Map from id to `send`. In `broadcast`, loop over the Map and skip the entry whose id equals `fromId`.",
          "solution": "function createRoom() {\n  const members = new Map();\n  return {\n    join(id, send) {\n      members.set(id, send);\n    },\n    leave(id) {\n      members.delete(id);\n    },\n    broadcast(fromId, message) {\n      for (const [id, send] of members) {\n        if (id !== fromId) send(message);\n      }\n    },\n    size() {\n      return members.size;\n    },\n  };\n}"
        }
      ],
      "sectionEn": "Realtime"
    },
    {
      "slug": "node-37-socket-io",
      "titleEn": "Socket.IO",
      "order": 37,
      "contentEn": "**Socket.IO** is a library built on top of WebSockets (with HTTP long-polling as a fallback). It is **not** the WebSocket protocol: a plain WebSocket client cannot talk to a Socket.IO server, and the other way around.\n\nWhat it adds:\n- **Named events** with payloads: `socket.emit('chat', { text })` and `socket.on('chat', handler)`\n- **Rooms**: `socket.join('room:42')` then `io.to('room:42').emit(...)`\n- **Namespaces** for separate channels over one connection\n- **Acknowledgements**: `socket.emit('save', data, (reply) => ...)`\n- **Automatic reconnection**, heartbeats and buffering\n- **Adapters** (for example the Redis adapter) so `io.to(room).emit` reaches sockets on all server instances\n\n```js\nio.on('connection', (socket) => {\n  socket.join(`user:${socket.data.userId}`);\n  socket.on('chat', (msg, ack) => { io.to(msg.room).emit('chat', msg); ack({ ok: true }); });\n});\n```\n\nUse plain WebSockets when you need a standard protocol, minimal overhead or non-JavaScript clients that expect raw sockets. Use Socket.IO when you want rooms, acknowledgements and reconnection handled for you. Authenticate in the connection middleware (`io.use`), and validate every incoming event payload.\n",
      "labs": [
        {
          "id": "node-37-socket-io-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Socket.IO",
          "instructions": "Can a browser using the native `new WebSocket(url)` connect to a Socket.IO server?",
          "starterCode": "",
          "options": [
            "Yes, they use the same protocol",
            "Yes, but only if long-polling is disabled",
            "Not directly, because Socket.IO has its own protocol on top of the transport; use the Socket.IO client",
            "Only through a Redis adapter"
          ],
          "answerIndex": 2,
          "explanation": "Socket.IO wraps messages in its own framing and handshake. Native WebSocket clients do not speak it."
        }
      ],
      "sectionEn": "Realtime"
    },
    {
      "slug": "node-38-logging-monitoring",
      "titleEn": "Logging & Monitoring",
      "order": 38,
      "contentEn": "You cannot fix what you cannot see. Production observability has three pillars: **logs** (what happened), **metrics** (how much, how fast) and **traces** (where a request spent its time).\n\n**Logs**\n- Write **structured JSON** (`pino`, `winston`) instead of free text so tools can search and filter by field.\n- Use **levels** (`debug`, `info`, `warn`, `error`) and keep production at `info`.\n- Attach a **request/correlation id** to every line of a request, and pass it to downstream services.\n- **Never log secrets or personal data**: passwords, tokens, `Authorization` headers, card numbers.\n\n**Metrics**: track the RED signals for each service: **R**ate (requests per second), **E**rrors (error ratio), **D**uration (latency percentiles such as p95/p99, not averages). Add event-loop lag, memory and CPU.\n\n**Health checks**: a *liveness* endpoint (is the process alive?) and a *readiness* endpoint (can it serve traffic, is the database reachable?). Orchestrators use them to restart or route around instances.\n\n**Alerts** should fire on user-visible symptoms (error rate, latency), not every CPU blip, and each alert should say what to do.\n",
      "labs": [
        {
          "id": "node-38-logging-monitoring-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Logging & Monitoring",
          "instructions": "Why report latency as p95/p99 instead of the average?",
          "starterCode": "",
          "options": [
            "Averages are expensive to compute",
            "A few very slow requests disappear in an average but are exactly what users feel in the tail",
            "Percentiles are required by HTTP",
            "Averages are always lower than the minimum"
          ],
          "answerIndex": 1,
          "explanation": "Latency distributions have long tails. The average hides outliers, while p95/p99 show how bad the slow requests really are."
        },
        {
          "id": "node-38-logging-monitoring-lab",
          "kind": "code",
          "level": "intermediate",
          "title": "Redact secrets from logs",
          "instructions": "Write `redact(value)` that returns a **copy** of any JSON-like value in which the value of every object key named `password`, `token`, `authorization` or `secret` (case-insensitive) is replaced with the string `'[REDACTED]'`. It must work on nested objects and arrays. Primitives are returned unchanged and the input must not be modified.",
          "starterCode": "function redact(value) {\n  return value;\n}\n",
          "testCode": "const input = { user: 'ann', Password: 'hunter2', nested: { token: 'abc', keep: 1 }, list: [{ Authorization: 'Bearer x' }, 'plain'] };\nconst snapshot = JSON.stringify(input);\ncheck(redact(input), { user: 'ann', Password: '[REDACTED]', nested: { token: '[REDACTED]', keep: 1 }, list: [{ Authorization: '[REDACTED]' }, 'plain'] }, 'redacts sensitive keys at any depth');\ncheck(JSON.stringify(input), snapshot, 'does not modify the input');\ncheck(redact('text'), 'text', 'primitives are unchanged');\ncheck(redact(null), null, 'null is unchanged');\n",
          "hint": "Recurse: map over arrays, and for objects build a new object with `Object.entries`, replacing values whose lower-cased key is in the sensitive set.",
          "solution": "const SENSITIVE = new Set(['password', 'token', 'authorization', 'secret']);\nfunction redact(value) {\n  if (Array.isArray(value)) return value.map(redact);\n  if (value && typeof value === 'object') {\n    const out = {};\n    for (const [key, v] of Object.entries(value)) {\n      out[key] = SENSITIVE.has(key.toLowerCase()) ? '[REDACTED]' : redact(v);\n    }\n    return out;\n  }\n  return value;\n}"
        }
      ],
      "sectionEn": "Production"
    },
    {
      "slug": "node-39-memory-leaks",
      "titleEn": "Memory Leaks",
      "order": 39,
      "contentEn": "A garbage collector frees memory that is **unreachable**. A leak in JavaScript is memory you still *reference* but no longer need.\n\nThe usual suspects:\n- **Unbounded caches and maps**: a module-level `Map` that only ever grows. Bound it (LRU, TTL) or use a real cache.\n- **Event listeners never removed**: every `emitter.on` in a request handler adds one more. Node warns at 11 listeners on an event.\n- **Timers never cleared** (`setInterval`) that keep closures alive.\n- **Closures** capturing large objects, and global variables or arrays that collect request data.\n- Promises that never settle, holding their callbacks forever.\n\nSpotting it: memory that climbs like a **staircase** and never drops after garbage collection, while a healthy process looks like a **sawtooth**. Watch `process.memoryUsage().heapUsed` and the RSS.\n\nFinding it:\n1. Run with `--inspect`, or take a heap snapshot (`--heapsnapshot-signal=SIGUSR2`).\n2. Take **two snapshots** under load, compare them, and look for object counts that keep growing and the **retainers** that hold them.\n\nFixes: bound the structure, remove listeners (`off`, `once`, or `AbortController`), clear timers, and use `WeakMap` / `WeakRef` when a cache should not keep its keys alive.\n",
      "labs": [
        {
          "id": "node-39-memory-leaks-quiz",
          "kind": "quiz",
          "level": "advanced",
          "title": "Check: Memory Leaks",
          "instructions": "A module-level `const seen = new Map()` stores every request id forever. What is the problem?",
          "starterCode": "",
          "options": [
            "Maps cannot store strings",
            "The Map keeps all entries reachable, so memory grows without bound: a leak",
            "The garbage collector only collects Maps on restart",
            "Nothing, because V8 compresses Maps"
          ],
          "answerIndex": 1,
          "explanation": "Anything reachable from a live variable is never collected. A cache or log of ids needs a size or time limit."
        },
        {
          "id": "node-39-memory-leaks-predict",
          "kind": "predict",
          "level": "advanced",
          "title": "Predict: Memory Leaks",
          "instructions": "What does this program print? Write each printed line on its own line, then check against what real Node printed.",
          "starterCode": "",
          "snippet": "const cache = new Map();\nfunction getUser(id) {\n  if (!cache.has(id)) cache.set(id, { id });\n  return cache.get(id);\n}\nfor (let i = 0; i < 1000; i++) getUser(i);\nconsole.log(cache.size);\nconst weak = new WeakMap();\nconst key = {};\nweak.set(key, 'data');\nconsole.log(weak.has(key), weak.has({}));",
          "expectedOutput": [
            "1000",
            "true false"
          ],
          "explanation": "The Map keeps all 1000 entries alive for as long as it exists. A WeakMap holds its keys weakly and only answers for the exact same object, so a fresh `{}` is not found."
        }
      ],
      "sectionEn": "Production"
    },
    {
      "slug": "node-40-performance-optimization",
      "titleEn": "Performance Optimization",
      "order": 40,
      "contentEn": "The first rule: **measure before you optimise**. Guessing wastes time on code that is not the bottleneck.\n\nTools: `autocannon` or `k6` for load, `node --cpu-prof` / `--prof` or Clinic.js for CPU profiles and flame graphs, `perf_hooks.monitorEventLoopDelay()` for **event-loop lag**, and APM/traces to see slow dependencies.\n\nWhere the time usually goes (in order of likelihood):\n1. **The database**: missing indexes, **N+1 queries** (one query for a list, then one per row), selecting too much, no pagination. Batch with `WHERE id IN (...)` or a DataLoader.\n2. **Waiting in series** what could run concurrently (`Promise.all`).\n3. **Synchronous work on the event loop**: `fs.readFileSync`, big `JSON.parse`/`stringify`, regex backtracking, crypto, compression. Move CPU work to worker threads.\n4. **No caching** for data that rarely changes (HTTP caching, Redis, in-memory).\n5. **Payload size**: compress (gzip/brotli), paginate, stream, send fewer fields.\n6. **Connection overhead**: keep-alive, pooling, HTTP/2.\n\nOptimise the biggest measured bottleneck, then measure again. Stop when you meet the goal.\n",
      "labs": [
        {
          "id": "node-40-performance-optimization-quiz",
          "kind": "quiz",
          "level": "advanced",
          "title": "Check: Performance Optimization",
          "instructions": "A page lists 50 orders and then runs one query per order to fetch its customer: 51 queries. What is this called and what is the fix?",
          "starterCode": "",
          "options": [
            "A cache stampede; add a lock",
            "The N+1 query problem; fetch the customers in one batched query (or join)",
            "A deadlock; shorten the transaction",
            "Event-loop starvation; add more threads"
          ],
          "answerIndex": 1,
          "explanation": "One query for the list plus N for the related rows is N+1. Batching the related lookups into one `IN (...)` query or a join removes the extra round trips."
        },
        {
          "id": "node-40-performance-optimization-lab",
          "kind": "code",
          "level": "advanced",
          "title": "Batch loader (fix N+1)",
          "instructions": "Write `createLoader(batchFn)` returning `{ load(key) }`. `load` returns a Promise for that key's value, but **all `load` calls made in the same tick must share a single call** to `batchFn(keys)`. `batchFn` takes an array of keys and returns a Promise of an array of values **in the same order**. If `batchFn` rejects, every pending `load` rejects with that error. Hint: `queueMicrotask`.",
          "starterCode": "function createLoader(batchFn) {\n  return {\n    load(key) {\n      return batchFn([key]).then((values) => values[0]);\n    },\n  };\n}\n",
          "testCode": "const calls = [];\nconst loader = createLoader(async (keys) => { calls.push(keys); return keys.map((k) => k * 10); });\nPromise.all([loader.load(1), loader.load(2), loader.load(3)]).then((values) => {\n  check(values, [10, 20, 30], 'each caller gets the value for its own key');\n  check(calls, [[1, 2, 3]], 'three loads in one tick make one batched call');\n});\nconst failing = createLoader(async () => { throw new Error('db down'); });\nfailing.load(1).catch((e) => check(e.message, 'db down', 'a failing batch rejects the callers'));\n",
          "hint": "Collect `{ key, resolve, reject }` entries in a queue and schedule one `queueMicrotask` the first time `load` is called in a tick. When it runs, take the queue, call `batchFn` once with all keys, and resolve each entry by its index.",
          "solution": "function createLoader(batchFn) {\n  let queue = [];\n  let scheduled = false;\n  return {\n    load(key) {\n      return new Promise((resolve, reject) => {\n        queue.push({ key, resolve, reject });\n        if (scheduled) return;\n        scheduled = true;\n        queueMicrotask(async () => {\n          const batch = queue;\n          queue = [];\n          scheduled = false;\n          try {\n            const values = await batchFn(batch.map((b) => b.key));\n            batch.forEach((b, i) => b.resolve(values[i]));\n          } catch (err) {\n            batch.forEach((b) => b.reject(err));\n          }\n        });\n      });\n    },\n  };\n}"
        }
      ],
      "sectionEn": "Production"
    },
    {
      "slug": "node-41-graceful-shutdown",
      "titleEn": "Graceful Shutdown",
      "order": 41,
      "contentEn": "Deploys, scaling and crashes all stop your process with a **signal**: `SIGTERM` (polite, \"please stop\") and `SIGINT` (Ctrl-C). If you ignore it, the platform sends `SIGKILL` after a grace period and in-flight requests are cut off.\n\nA graceful shutdown:\n\n```js\nfunction shutdown(signal) {\n  console.log(`${signal}: shutting down`);\n  readiness = false;                       // 1. health check starts failing, the load balancer stops sending traffic\n  server.close(async () => {               // 2. stop accepting new connections, finish in-flight requests\n    await queue.close();                   // 3. close in reverse order of creation\n    await db.end();\n    process.exit(0);\n  });\n  setTimeout(() => process.exit(1), 10_000).unref();   // 4. never hang: force exit after a deadline\n}\nprocess.on('SIGTERM', () => shutdown('SIGTERM'));\nprocess.on('SIGINT', () => shutdown('SIGINT'));\n```\n\nDetails that matter:\n- `server.close()` waits for **keep-alive** connections too. Call `server.closeIdleConnections()` (Node 18.2+) or track sockets.\n- Close resources in **reverse order** of how you opened them (HTTP server → workers/queues → database).\n- Make shutdown **idempotent**: a second signal must not start it again.\n- In Kubernetes, set `terminationGracePeriodSeconds` longer than your shutdown deadline, and note that a `preStop` delay helps the load balancer catch up.\n",
      "labs": [
        {
          "id": "node-41-graceful-shutdown-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Graceful Shutdown",
          "instructions": "What should a service do first when it receives SIGTERM?",
          "starterCode": "",
          "options": [
            "Call `process.exit(0)` immediately",
            "Ignore it until SIGKILL arrives",
            "Stop receiving new work (fail readiness, close the server), finish in-flight work, then close resources and exit",
            "Restart itself in place"
          ],
          "answerIndex": 2,
          "explanation": "The goal is that no accepted request is dropped. Stop intake, drain, release connections, exit, with a hard deadline as a safety net."
        },
        {
          "id": "node-41-graceful-shutdown-lab",
          "kind": "code",
          "level": "intermediate",
          "title": "Ordered, idempotent shutdown",
          "instructions": "Write `createShutdown(steps)`, where `steps` is an array of `{ name, close }` listed in the order they were **opened** and `close` is an async function. Return a function `shutdown()` that closes the steps in **reverse order**, one after another, and keeps going even if a step throws. It resolves with `{ closed, failed }`: arrays of the step names that succeeded and failed, in the order they were attempted. Calling `shutdown()` again must return the **same promise** without closing anything twice.",
          "starterCode": "function createShutdown(steps) {\n  return function shutdown() {\n    return Promise.resolve({ closed: [], failed: [] });\n  };\n}\n",
          "testCode": "const order = [];\nconst steps = [\n  { name: 'db', close: async () => { order.push('db'); } },\n  { name: 'queue', close: async () => { order.push('queue'); throw new Error('stuck'); } },\n  { name: 'http', close: async () => { order.push('http'); } },\n];\nconst shutdown = createShutdown(steps);\nconst first = shutdown();\ncheck(shutdown() === first, true, 'a second call returns the same promise');\nfirst.then((result) => {\n  check(order, ['http', 'queue', 'db'], 'closes in reverse order of opening');\n  check(result, { closed: ['http', 'db'], failed: ['queue'] }, 'a failing step does not stop the others');\n});\n",
          "hint": "Cache the promise in a variable and return it on later calls. Inside, loop over `[...steps].reverse()`, `await close()` in a try/catch, and push the name into `closed` or `failed`.",
          "solution": "function createShutdown(steps) {\n  let running = null;\n  return function shutdown() {\n    if (running) return running;\n    running = (async () => {\n      const closed = [];\n      const failed = [];\n      for (const { name, close } of [...steps].reverse()) {\n        try {\n          await close();\n          closed.push(name);\n        } catch {\n          failed.push(name);\n        }\n      }\n      return { closed, failed };\n    })();\n    return running;\n  };\n}"
        }
      ],
      "sectionEn": "Production"
    },
    {
      "slug": "node-42-unit-integration-tests",
      "titleEn": "Unit & Integration Tests",
      "order": 42,
      "contentEn": "Tests let you change code without fear. A healthy mix is a **pyramid**:\n\n- **Unit tests**: one function or class, no network or database, thousands of them, milliseconds each. Put your business rules here (this is why use cases should not touch HTTP).\n- **Integration tests**: several parts together, such as an Express route with a real test database (use a container). Fewer, slower, they catch wiring mistakes.\n- **End-to-end tests**: the whole system through the UI or public API. Fewest, slowest, most brittle: keep them for critical journeys.\n\nTools: the built-in `node:test`, Vitest or Jest for running, `supertest` for HTTP, `bun test` on Bun.\n\nHabits:\n- **Arrange, Act, Assert**: set up, do one thing, check the result.\n- **Mock boundaries, not internals**: fake the clock, network and payment provider, but do not mock the function you are testing.\n- **Make tests deterministic**: inject time and randomness instead of calling `Date.now()` or `Math.random()` directly.\n- **Test behaviour, not implementation**, so refactors do not break tests.\n- One reason to fail per test, with a name that reads as a sentence.\n- Coverage shows what code ran, **not** that it is checked properly.\n",
      "labs": [
        {
          "id": "node-42-unit-integration-tests-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Unit & Integration Tests",
          "instructions": "A function calls `Date.now()` directly and its test is flaky around midnight. What is the best fix?",
          "starterCode": "",
          "options": [
            "Retry the test three times",
            "Run the test only during the day",
            "Pass the current time in as a parameter, or inject a clock, so the test controls it",
            "Delete the test"
          ],
          "answerIndex": 2,
          "explanation": "Hidden inputs like the clock make behaviour non-deterministic. Injecting them keeps the function pure for the test and unchanged in production."
        },
        {
          "id": "node-42-unit-integration-tests-lab",
          "kind": "code",
          "level": "intermediate",
          "title": "Write a mini test runner",
          "instructions": "Write `createTestRunner()` returning `{ test(name, fn), run() }`. `test` registers a test (sync or async function). `run()` is async: it runs the tests **one after another in registration order**, and resolves with an array of `{ name, ok: true }` for passing tests and `{ name, ok: false, error: message }` for tests that throw or reject. One failing test must not stop the rest.",
          "starterCode": "function createTestRunner() {\n  return {\n    test(name, fn) {},\n    async run() { return []; },\n  };\n}\n",
          "testCode": "const runner = createTestRunner();\nrunner.test('adds', () => { if (1 + 1 !== 2) throw new Error('math broke'); });\nrunner.test('fails', () => { throw new Error('boom'); });\nrunner.test('async ok', async () => { await Promise.resolve(); });\nrunner.test('async fails', async () => { throw new Error('later'); });\nrunner.run().then((results) => {\n  check(results, [\n    { name: 'adds', ok: true },\n    { name: 'fails', ok: false, error: 'boom' },\n    { name: 'async ok', ok: true },\n    { name: 'async fails', ok: false, error: 'later' },\n  ], 'runs in order and reports each result');\n});\n",
          "hint": "Store `{ name, fn }` pairs. In `run`, loop with `for...of`, wrap `await t.fn()` in try/catch, and push `ok: true` or `ok: false` with `err.message`.",
          "solution": "function createTestRunner() {\n  const tests = [];\n  return {\n    test(name, fn) {\n      tests.push({ name, fn });\n    },\n    async run() {\n      const results = [];\n      for (const t of tests) {\n        try {\n          await t.fn();\n          results.push({ name: t.name, ok: true });\n        } catch (err) {\n          results.push({ name: t.name, ok: false, error: err.message });\n        }\n      }\n      return results;\n    },\n  };\n}"
        }
      ],
      "sectionEn": "Production"
    },
    {
      "slug": "node-43-scalability-load-balancing",
      "titleEn": "Scalability & Load Balancing",
      "order": 43,
      "contentEn": "**Vertical scaling** means a bigger machine; **horizontal scaling** means more machines behind a **load balancer**. Horizontal scaling is where reliability comes from, but it requires your app to be **stateless**: no sessions, uploads or counters kept only in one process's memory. Put state in Redis, a database or object storage.\n\nLoad balancing strategies:\n- **Round robin**: each server in turn. Simple, assumes similar requests.\n- **Least connections / least load**: better when request costs vary.\n- **Hash-based or sticky**: the same client (or key) goes to the same server. Needed by WebSockets or in-memory sessions, but it reduces balance and makes failures more painful.\n\nA balancer also does **health checks** and removes failing servers, terminates TLS, and can add caching and rate limits.\n\nThe scaling checklist, roughly in order:\n1. Make the app stateless; measure the real bottleneck.\n2. Cache (HTTP/CDN for static content, Redis for data).\n3. Move slow work to queues and workers.\n4. Add **read replicas** for read-heavy databases; shard only when you must.\n5. **Autoscale** on a good signal (CPU, queue depth, latency) with sensible minimums.\n6. Protect the system: rate limits, timeouts, circuit breakers, load shedding.\n\nThe database is usually the hardest part to scale, because the app tier scales out almost for free.\n",
      "labs": [
        {
          "id": "node-43-scalability-load-balancing-quiz",
          "kind": "quiz",
          "level": "advanced",
          "title": "Check: Scalability & Load Balancing",
          "instructions": "Why must an app be stateless to scale horizontally behind a round-robin load balancer?",
          "starterCode": "",
          "options": [
            "Stateless apps use less CPU",
            "Consecutive requests from one user may reach different instances, so any state kept in one process's memory would be missing there",
            "Load balancers refuse stateful apps",
            "HTTP is a stateless protocol and cannot carry cookies"
          ],
          "answerIndex": 1,
          "explanation": "Round robin spreads requests over instances. Shared state (sessions, caches, uploads) must live outside any single process, or the next request lands on an instance that has not seen it."
        },
        {
          "id": "node-43-scalability-load-balancing-lab",
          "kind": "code",
          "level": "advanced",
          "title": "Round-robin balancer with health",
          "instructions": "Write `createBalancer(servers)` where `servers` is an array of names. Return `{ pick(), markDown(name), markUp(name) }`. `pick()` returns the **next healthy** server in round-robin order, skipping those marked down, and continues from the one after the server it returned. If every server is down, `pick()` throws an Error with the message `no healthy servers`.",
          "starterCode": "function createBalancer(servers) {\n  return {\n    pick() { return servers[0]; },\n    markDown(name) {},\n    markUp(name) {},\n  };\n}\n",
          "testCode": "const lb = createBalancer(['a', 'b', 'c']);\ncheck([lb.pick(), lb.pick(), lb.pick(), lb.pick()], ['a', 'b', 'c', 'a'], 'cycles through the servers in order');\nlb.markDown('b');\ncheck([lb.pick(), lb.pick(), lb.pick()], ['c', 'a', 'c'], 'skips a server that is down');\nlb.markDown('a');\nlb.markDown('c');\nlet message = null;\ntry { lb.pick(); } catch (e) { message = e.message; }\ncheck(message, 'no healthy servers', 'throws when everything is down');\nlb.markUp('a');\ncheck(lb.pick(), 'a', 'a recovered server is used again');\n",
          "hint": "Remember where the next search should start. Loop up to `servers.length` times from that position (with `% length`), return the first server that is not down and move the start just past it.",
          "solution": "function createBalancer(servers) {\n  const down = new Set();\n  let next = 0;\n  return {\n    pick() {\n      for (let n = 0; n < servers.length; n++) {\n        const server = servers[(next + n) % servers.length];\n        if (!down.has(server)) {\n          next = (next + n + 1) % servers.length;\n          return server;\n        }\n      }\n      throw new Error('no healthy servers');\n    },\n    markDown(name) {\n      down.add(name);\n    },\n    markUp(name) {\n      down.delete(name);\n    },\n  };\n}"
        }
      ],
      "sectionEn": "Production"
    }
  ]
};

export default course;
