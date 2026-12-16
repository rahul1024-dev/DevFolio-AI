const makePractical = (title, task, starterCode, solution, checks) => ({
  title,
  task,
  starterCode,
  solution,
  checks,
});

const makeTopic = ({
  id,
  title,
  description,
  explanation,
  why,
  how,
  syntax,
  syntaxExplanation,
  examples,
  whenToUse,
  commonMistakes,
  realWorld,
  practicals,
  quickChecks,
}) => ({
  id,
  title,
  description,

  lesson: {
    sections: [
      {
        title: "Explanation",
        content: explanation,
      },
      {
        title: "Why it is used",
        content: why,
      },
      {
        title: "How it works",
        content: how,
      },
      {
        title: "Syntax",
        content: syntax,
      },
      {
        title: "Syntax explanation",
        content: syntaxExplanation,
      },
      {
        title: "Examples",
        content: examples,
      },
      {
        title: "When / where to use",
        content: whenToUse,
      },
      {
        title: "Common mistakes",
        content: commonMistakes,
      },
      {
        title: "Real-world usage",
        content: realWorld,
      },
    ],
  },

  practicals,
  quickChecks,
});

/* =========================================================
   BASIC
========================================================= */

const basicTopics = [
  makeTopic({
    id: "nodejs-introduction",
    title: "Node.js Introduction",
    description: "Understand Node.js and why JavaScript can run outside the browser.",
    explanation:
      "Node.js is a JavaScript runtime built on Chrome's V8 engine. It allows JavaScript programs to execute outside a web browser and is widely used for backend services, APIs, automation, and command-line tools.",
    why:
      "Node.js allows developers to use JavaScript across both frontend and backend applications. Its event-driven design makes it well suited for I/O-heavy applications.",
    how:
      "Node.js executes JavaScript using the V8 engine and provides server-side APIs for files, networking, processes, environment variables, and other operating-system operations.",
    syntax:
      `console.log("Hello from Node.js");`,
    syntaxExplanation:
      "The console object is available in Node.js and can be used to print information while a program is running.",
    examples:
      `console.log("Server starting...");
console.log(process.version);`,
    whenToUse:
      "Use Node.js when building APIs, backend services, CLI tools, real-time applications, or JavaScript-based automation.",
    commonMistakes:
      "Do not assume browser APIs such as document and window are automatically available in Node.js.",
    realWorld:
      "Node.js is commonly used for REST APIs, microservices, developer tools, backend applications, and real-time services.",
    practicals: [
      makePractical(
        "Print a Node.js message",
        "Create a program that prints a welcome message.",
        `console.log("");`,
        `console.log("Welcome to Node.js");`,
        [{ type: "contains", value: "Welcome to Node.js" }]
      ),
      makePractical(
        "Display Node version",
        "Print the Node.js version using process.version.",
        `console.log();`,
        `console.log(process.version);`,
        [{ type: "contains", value: "process.version" }]
      ),
      makePractical(
        "Display process information",
        "Print the current process ID.",
        `console.log();`,
        `console.log(process.pid);`,
        [{ type: "contains", value: "process.pid" }]
      ),
      makePractical(
        "Create a greeting function",
        "Create a function that prints a backend greeting.",
        `function greet() {
  
}`,
        `function greet() {
  console.log("Backend development started");
}

greet();`,
        [{ type: "contains", value: "Backend development started" }]
      ),
      makePractical(
        "Read the platform",
        "Print the operating-system platform used by Node.js.",
        `console.log();`,
        `console.log(process.platform);`,
        [{ type: "contains", value: "process.platform" }]
      ),
      makePractical(
        "Create your first Node program",
        "Create a small program displaying application information.",
        `const appName = "";

console.log(appName);`,
        `const appName = "DevFolio API";
const version = "1.0.0";

console.log(appName);
console.log(version);`,
        [{ type: "contains", value: "DevFolio API" }]
      ),
    ],
    quickChecks: [
      "What is Node.js?",
      "Which JavaScript engine powers Node.js?",
      "Can Node.js run JavaScript outside browsers?",
      "Name one backend use of Node.js.",
    ],
  }),

  makeTopic({
    id: "nodejs-runtime-architecture",
    title: "Node.js Runtime & Architecture",
    description: "Understand the event-driven Node.js runtime.",
    explanation:
      "Node.js uses an event-driven, non-blocking architecture. JavaScript execution happens on the main thread while asynchronous I/O work is handled through the runtime and operating system.",
    why:
      "This architecture allows Node.js applications to handle many concurrent I/O operations efficiently.",
    how:
      "A request starts an operation, Node.js continues processing other work, and a callback, promise, or async function handles the result when the operation completes.",
    syntax:
      `setTimeout(() => {
  console.log("Completed");
}, 1000);`,
    syntaxExplanation:
      "setTimeout schedules a callback without blocking the JavaScript execution flow.",
    examples:
      `console.log("Start");

setTimeout(() => {
  console.log("Async operation");
}, 1000);

console.log("End");`,
    whenToUse:
      "This model is important when designing APIs that perform database, file, network, or external-service operations.",
    commonMistakes:
      "Do not describe Node.js as creating one JavaScript thread for every incoming request.",
    realWorld:
      "High-concurrency API servers use Node.js's event-driven architecture for network and database operations.",
    practicals: [
      makePractical(
        "Observe asynchronous execution",
        "Print Start, schedule a timer, then print End.",
        `console.log("Start");

setTimeout(() => {
  console.log("");
}, 500);

console.log("");`,
        `console.log("Start");

setTimeout(() => {
  console.log("Timer finished");
}, 500);

console.log("End");`,
        [{ type: "contains", value: "Timer finished" }]
      ),
      makePractical(
        "Schedule two operations",
        "Create two timers with different delays.",
        `setTimeout(() => {
  
}, 100);

setTimeout(() => {
  
}, 200);`,
        `setTimeout(() => {
  console.log("First");
}, 100);

setTimeout(() => {
  console.log("Second");
}, 200);`,
        [{ type: "contains", value: "First" }]
      ),
      makePractical(
        "Use a callback",
        "Execute a callback after an operation completes.",
        `function processTask(callback) {
  
}`,
        `function processTask(callback) {
  console.log("Processing");
  callback();
}

processTask(() => {
  console.log("Completed");
});`,
        [{ type: "contains", value: "callback" }]
      ),
      makePractical(
        "Create an asynchronous function",
        "Use async and await with a Promise.",
        `async function run() {

}`,
        `async function run() {
  const result = await Promise.resolve("Done");
  console.log(result);
}

run();`,
        [{ type: "contains", value: "await" }]
      ),
      makePractical(
        "Simulate I/O",
        "Simulate a delayed backend operation.",
        `function loadData() {

}`,
        `function loadData() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Data loaded"), 300);
  });
}

loadData().then(console.log);`,
        [{ type: "contains", value: "Promise" }]
      ),
      makePractical(
        "Compare blocking and non-blocking flow",
        "Create a small example showing asynchronous execution.",
        `console.log("A");

console.log("B");`,
        `console.log("A");

setTimeout(() => {
  console.log("Async B");
}, 0);

console.log("C");`,
        [{ type: "contains", value: "Async B" }]
      ),
    ],
    quickChecks: [
      "What does event-driven mean?",
      "What is non-blocking I/O?",
      "Why is Node.js useful for I/O-heavy applications?",
      "What is the purpose of the event loop?",
    ],
  }),

  makeTopic({
    id: "npm-package-json",
    title: "npm & package.json",
    description: "Learn how npm manages Node.js packages and project metadata.",
    explanation:
      "npm is the standard package manager commonly used with Node.js. The package.json file stores project metadata, scripts, dependencies, and configuration.",
    why:
      "Package management allows projects to reuse libraries and keep dependency versions consistent.",
    how:
      "npm reads package.json and package-lock.json to install and manage project dependencies.",
    syntax:
      `npm init
npm install express
npm run start`,
    syntaxExplanation:
      "npm init creates project metadata, npm install adds dependencies, and npm run executes package scripts.",
    examples:
      `"scripts": {
  "start": "node server.js",
  "dev": "node --watch server.js"
}`,
    whenToUse:
      "Every Node.js application normally uses package.json to manage dependencies and scripts.",
    commonMistakes:
      "Do not manually edit dependency versions without understanding semantic versioning and lock files.",
    realWorld:
      "Professional Node.js repositories use package.json and lock files to make installations reproducible.",
    practicals: [
      makePractical(
        "Initialize a project",
        "Create a new npm project using default settings.",
        `// Run:
// npm init -y`,
        `npm init -y`,
        [{ type: "contains", value: "npm init" }]
      ),
      makePractical(
        "Install Express",
        "Install Express as a project dependency.",
        `// Install Express`,
        `npm install express`,
        [{ type: "contains", value: "npm install express" }]
      ),
      makePractical(
        "Create a start script",
        "Add a start command to package.json.",
        `"scripts": {}`,
        `"scripts": {
  "start": "node server.js"
}`,
        [{ type: "contains", value: "node server.js" }]
      ),
      makePractical(
        "Create a development script",
        "Add a development command using Node's watch mode.",
        `"scripts": {}`,
        `"scripts": {
  "dev": "node --watch server.js"
}`,
        [{ type: "contains", value: "node --watch" }]
      ),
      makePractical(
        "Inspect dependencies",
        "Create a package.json dependency entry for Express.",
        `"dependencies": {}`,
        `"dependencies": {
  "express": "^5.0.0"
}`,
        [{ type: "contains", value: "express" }]
      ),
      makePractical(
        "Create project metadata",
        "Define basic Node project metadata.",
        `{
}`,
        `{
  "name": "devfolio-api",
  "version": "1.0.0",
  "main": "server.js"
}`,
        [{ type: "contains", value: "devfolio-api" }]
      ),
    ],
    quickChecks: [
      "What is npm?",
      "What is package.json?",
      "What does npm install do?",
      "Why are npm scripts useful?",
    ],
  }),

  makeTopic({
    id: "commonjs-es-modules",
    title: "CommonJS & ES Modules",
    description: "Understand the two major module systems used in Node.js.",
    explanation:
      "Node.js supports CommonJS and ECMAScript Modules. CommonJS uses require and module.exports, while ES Modules use import and export.",
    why:
      "Modules allow applications to split functionality into reusable files.",
    how:
      "A module exports values and another module imports those values.",
    syntax:
      `export const add = (a, b) => a + b;

import { add } from "./math.js";`,
    syntaxExplanation:
      "The export statement exposes functionality while import makes exported functionality available in another module.",
    examples:
      `// math.js
export const add = (a, b) => a + b;

// server.js
import { add } from "./math.js";`,
    whenToUse:
      "Use modules to separate routes, controllers, services, utilities, and configuration.",
    commonMistakes:
      "Do not mix CommonJS and ES Module syntax without configuring the project correctly.",
    realWorld:
      "Modern Express applications commonly use ES Modules or consistently configured CommonJS modules.",
    practicals: [
      makePractical(
        "Export a function",
        "Export an add function using ES Modules.",
        `export const add = () => {};`,
        `export const add = (a, b) => a + b;`,
        [{ type: "contains", value: "export" }]
      ),
      makePractical(
        "Import a function",
        "Import add from a local module.",
        `import {} from "./math.js";`,
        `import { add } from "./math.js";

console.log(add(2, 3));`,
        [{ type: "contains", value: "import" }]
      ),
      makePractical(
        "Create a default export",
        "Export a configuration object as the default export.",
        `const config = {};

export default config;`,
        `const config = {
  port: 5000
};

export default config;`,
        [{ type: "contains", value: "export default" }]
      ),
      makePractical(
        "Create a CommonJS export",
        "Export a function using module.exports.",
        `function greet() {

}`,
        `function greet(name) {
  return "Hello " + name;
}

module.exports = greet;`,
        [{ type: "contains", value: "module.exports" }]
      ),
      makePractical(
        "Use require",
        "Load a CommonJS module.",
        `const greet = require("./greet");`,
        `const greet = require("./greet");

console.log(greet("Rahul"));`,
        [{ type: "contains", value: "require" }]
      ),
      makePractical(
        "Create a utility module",
        "Create a reusable validation utility.",
        `export function isEmail(value) {

}`,
        `export function isEmail(value) {
  return value.includes("@");
}`,
        [{ type: "contains", value: "isEmail" }]
      ),
    ],
    quickChecks: [
      "What does export do?",
      "What does import do?",
      "What is CommonJS?",
      "What is an ES Module?",
    ],
  }),

  makeTopic({
    id: "node-core-modules",
    title: "Node.js Core Modules",
    description: "Learn the built-in modules provided by Node.js.",
    explanation:
      "Node.js includes built-in modules such as fs, path, os, http, events, crypto, and process-related APIs.",
    why:
      "Core modules provide server-side functionality without requiring third-party packages.",
    how:
      "Applications import or require a core module and call its APIs.",
    syntax:
      `import os from "node:os";

console.log(os.platform());`,
    syntaxExplanation:
      "The node: prefix explicitly identifies a Node.js built-in module.",
    examples:
      `import path from "node:path";

console.log(path.join("src", "server.js"));`,
    whenToUse:
      "Use core modules for filesystem operations, paths, HTTP servers, operating-system information, events, and cryptographic functionality.",
    commonMistakes:
      "Do not install third-party packages for functionality already available through a suitable core module.",
    realWorld:
      "Backend applications frequently combine fs, path, http, crypto, and os with application-specific modules.",
    practicals: [
      makePractical(
        "Use the path module",
        "Join two path segments.",
        `import path from "node:path";

console.log();`,
        `import path from "node:path";

console.log(path.join("src", "server.js"));`,
        [{ type: "contains", value: "path.join" }]
      ),
      makePractical(
        "Use the OS module",
        "Print the operating-system platform.",
        `import os from "node:os";

console.log();`,
        `import os from "node:os";

console.log(os.platform());`,
        [{ type: "contains", value: "os.platform" }]
      ),
      makePractical(
        "Use crypto",
        "Generate a random UUID.",
        `import crypto from "node:crypto";

console.log();`,
        `import crypto from "node:crypto";

console.log(crypto.randomUUID());`,
        [{ type: "contains", value: "randomUUID" }]
      ),
      makePractical(
        "Use URL",
        "Parse a URL using Node's URL class.",
        `const url = new URL("");`,
        `const url = new URL("https://example.com/users?id=10");

console.log(url.pathname);`,
        [{ type: "contains", value: "pathname" }]
      ),
      makePractical(
        "Inspect memory",
        "Print Node.js memory usage.",
        `console.log();`,
        `console.log(process.memoryUsage());`,
        [{ type: "contains", value: "memoryUsage" }]
      ),
      makePractical(
        "Combine core modules",
        "Create a small program using path and os.",
        `import path from "node:path";
import os from "node:os";`,
        `import path from "node:path";
import os from "node:os";

console.log(path.basename("/api/users"));
console.log(os.platform());`,
        [{ type: "contains", value: "path.basename" }]
      ),
    ],
    quickChecks: [
      "Name three Node.js core modules.",
      "Why use node: prefixes?",
      "What does the path module provide?",
      "What does the os module provide?",
    ],
  }),

  makeTopic({
    id: "file-system-module",
    title: "File System Module",
    description: "Read, write, create, and manage files using Node.js.",
    explanation:
      "The fs module provides APIs for interacting with files and directories.",
    why:
      "Backend applications often need to read configuration files, store generated files, process uploads, or work with logs.",
    how:
      "The fs module provides synchronous and asynchronous APIs. Promise-based APIs are useful with async/await.",
    syntax:
      `import { readFile, writeFile } from "node:fs/promises";`,
    syntaxExplanation:
      "The promise-based filesystem API works naturally with async/await.",
    examples:
      `import { writeFile } from "node:fs/promises";

await writeFile("message.txt", "Hello Node.js");`,
    whenToUse:
      "Use fs for controlled server-side file operations such as configuration, exports, logs, and generated content.",
    commonMistakes:
      "Avoid synchronous file operations inside frequently executed request handlers because they can block the event loop.",
    realWorld:
      "File handling is used for reports, uploads, generated documents, logs, and application configuration.",
    practicals: [
      makePractical(
        "Write a file",
        "Create a text file containing a message.",
        `import { writeFile } from "node:fs/promises";

await writeFile("", "");`,
        `import { writeFile } from "node:fs/promises";

await writeFile("message.txt", "Hello from Node.js");`,
        [{ type: "contains", value: "writeFile" }]
      ),
      makePractical(
        "Read a file",
        "Read a text file using promises.",
        `import { readFile } from "node:fs/promises";

const data = await readFile("");`,
        `import { readFile } from "node:fs/promises";

const data = await readFile("message.txt", "utf8");
console.log(data);`,
        [{ type: "contains", value: "readFile" }]
      ),
      makePractical(
        "Append to a file",
        "Append a second line to an existing file.",
        `import { appendFile } from "node:fs/promises";

await appendFile("", "");`,
        `import { appendFile } from "node:fs/promises";

await appendFile("message.txt", "\\nSecond line");`,
        [{ type: "contains", value: "appendFile" }]
      ),
      makePractical(
        "Create a directory",
        "Create a logs directory.",
        `import { mkdir } from "node:fs/promises";

await mkdir("");`,
        `import { mkdir } from "node:fs/promises";

await mkdir("logs", { recursive: true });`,
        [{ type: "contains", value: "mkdir" }]
      ),
      makePractical(
        "Check file existence",
        "Check whether a file exists using access.",
        `import { access } from "node:fs/promises";

try {

} catch (error) {

}`,
        `import { access } from "node:fs/promises";

try {
  await access("message.txt");
  console.log("File exists");
} catch {
  console.log("File does not exist");
}`,
        [{ type: "contains", value: "access" }]
      ),
      makePractical(
        "Create a JSON file",
        "Store application settings as JSON.",
        `import { writeFile } from "node:fs/promises";

const settings = {};`,
        `import { writeFile } from "node:fs/promises";

const settings = {
  port: 5000,
  environment: "development"
};

await writeFile(
  "settings.json",
  JSON.stringify(settings, null, 2)
);`,
        [{ type: "contains", value: "JSON.stringify" }]
      ),
    ],
    quickChecks: [
      "What does fs stand for?",
      "Why prefer asynchronous file operations?",
      "What does readFile do?",
      "What does writeFile do?",
    ],
  }),

  makeTopic({
    id: "path-os-modules",
    title: "Path & OS Modules",
    description: "Work safely with filesystem paths and operating-system information.",
    explanation:
      "The path module handles platform-independent filesystem paths, while os provides operating-system information.",
    why:
      "Hard-coded paths can behave differently across Windows, Linux, and macOS.",
    how:
      "Path functions such as join, resolve, basename, dirname, and extname construct and inspect paths.",
    syntax:
      `path.join("uploads", "images", "photo.jpg");
path.extname("photo.jpg");`,
    syntaxExplanation:
      "join creates a valid path while extname extracts the file extension.",
    examples:
      `import path from "node:path";

console.log(path.basename("/uploads/photo.jpg"));
console.log(path.extname("photo.jpg"));`,
    whenToUse:
      "Use path whenever a server works with files or directories.",
    commonMistakes:
      "Do not manually concatenate paths with '/' or '\\\\' when path.join can handle platform differences.",
    realWorld:
      "File upload systems, build tools, logging systems, and server configuration commonly use path.",
    practicals: [
      makePractical(
        "Join a path",
        "Build an uploads path.",
        `import path from "node:path";

const filePath = path.join();`,
        `import path from "node:path";

const filePath = path.join("uploads", "images", "photo.jpg");
console.log(filePath);`,
        [{ type: "contains", value: "path.join" }]
      ),
      makePractical(
        "Get a filename",
        "Extract the filename from a path.",
        `console.log(path.basename(""));`,
        `import path from "node:path";

console.log(path.basename("/uploads/photo.jpg"));`,
        [{ type: "contains", value: "basename" }]
      ),
      makePractical(
        "Get an extension",
        "Extract a file extension.",
        `console.log(path.extname(""));`,
        `import path from "node:path";

console.log(path.extname("report.pdf"));`,
        [{ type: "contains", value: "extname" }]
      ),
      makePractical(
        "Get a directory",
        "Extract the directory portion of a path.",
        `console.log(path.dirname(""));`,
        `import path from "node:path";

console.log(path.dirname("/app/uploads/photo.jpg"));`,
        [{ type: "contains", value: "dirname" }]
      ),
      makePractical(
        "Inspect CPU count",
        "Display the number of available CPU cores.",
        `import os from "node:os";

console.log();`,
        `import os from "node:os";

console.log(os.cpus().length);`,
        [{ type: "contains", value: "os.cpus" }]
      ),
      makePractical(
        "Build an application path",
        "Create an absolute path from the current working directory.",
        `import path from "node:path";

console.log();`,
        `import path from "node:path";

console.log(path.resolve("uploads", "profile.png"));`,
        [{ type: "contains", value: "path.resolve" }]
      ),
    ],
    quickChecks: [
      "Why is path.join useful?",
      "What does basename return?",
      "What does extname return?",
      "What information can os.cpus provide?",
    ],
  }),

  makeTopic({
    id: "events-eventemitter",
    title: "Events & EventEmitter",
    description: "Create and respond to custom events in Node.js.",
    explanation:
      "EventEmitter is a Node.js class that allows objects to emit named events and register listeners.",
    why:
      "Events provide a useful communication pattern for loosely coupled components.",
    how:
      "A listener is registered with on, and an event is triggered with emit.",
    syntax:
      `import { EventEmitter } from "node:events";

const emitter = new EventEmitter();

emitter.on("ready", () => {
  console.log("Ready");
});

emitter.emit("ready");`,
    syntaxExplanation:
      "on registers a listener and emit triggers the corresponding event.",
    examples:
      `emitter.on("userRegistered", (user) => {
  console.log(user.email);
});

emitter.emit("userRegistered", {
  email: "user@example.com"
});`,
    whenToUse:
      "Use EventEmitter for internal application events such as logging, notifications, or lifecycle events.",
    commonMistakes:
      "Do not create unnecessary global event systems when direct function calls are simpler.",
    realWorld:
      "Node.js itself uses events extensively for streams, servers, processes, and other runtime APIs.",
    practicals: [
      makePractical(
        "Create an emitter",
        "Create an EventEmitter instance.",
        `import { EventEmitter } from "node:events";

const emitter = new EventEmitter();`,
        `import { EventEmitter } from "node:events";

const emitter = new EventEmitter();`,
        [{ type: "contains", value: "EventEmitter" }]
      ),
      makePractical(
        "Listen for an event",
        "Listen for a ready event.",
        `emitter.on("ready", () => {

});`,
        `emitter.on("ready", () => {
  console.log("Application ready");
});`,
        [{ type: "contains", value: 'on("ready"' }]
      ),
      makePractical(
        "Emit an event",
        "Trigger the ready event.",
        `emitter.emit("");`,
        `emitter.emit("ready");`,
        [{ type: "contains", value: 'emit("ready")' }]
      ),
      makePractical(
        "Pass event data",
        "Send a user object with an event.",
        `emitter.on("user", (user) => {

});`,
        `emitter.on("user", (user) => {
  console.log(user.name);
});

emitter.emit("user", {
  name: "Rahul"
});`,
        [{ type: "contains", value: "user.name" }]
      ),
      makePractical(
        "Remove a listener",
        "Remove an event listener using off.",
        `const handler = () => {
  console.log("Called");
};

emitter.on("data", handler);`,
        `const handler = () => {
  console.log("Called");
};

emitter.on("data", handler);
emitter.off("data", handler);`,
        [{ type: "contains", value: "emitter.off" }]
      ),
      makePractical(
        "Build an application event",
        "Create a user registration event.",
        `emitter.on("registered", (user) => {

});`,
        `emitter.on("registered", (user) => {
  console.log("New user:", user.email);
});

emitter.emit("registered", {
  email: "rahul@example.com"
});`,
        [{ type: "contains", value: "registered" }]
      ),
    ],
    quickChecks: [
      "What is EventEmitter?",
      "What does on do?",
      "What does emit do?",
      "Why are events useful?",
    ],
  }),
];

/* =========================================================
   CORE
========================================================= */

const coreTopics = [
  makeTopic({
    id: "http-module",
    title: "HTTP Module",
    description: "Create HTTP servers using Node.js's built-in HTTP module.",
    explanation:
      "The HTTP module provides APIs for creating servers and handling HTTP requests and responses without Express.",
    why:
      "Understanding the HTTP module makes the request-response lifecycle easier to understand before using frameworks.",
    how:
      "createServer receives a callback containing request and response objects.",
    syntax:
      `import http from "node:http";

const server = http.createServer((req, res) => {
  res.end("Hello");
});

server.listen(5000);`,
    syntaxExplanation:
      "The request contains incoming information while the response is used to send data back to the client.",
    examples:
      `if (req.url === "/") {
  res.writeHead(200, {
    "Content-Type": "text/plain"
  });

  res.end("Home");
}`,
    whenToUse:
      "Use the HTTP module for learning, lightweight servers, custom protocols, or cases where a framework is unnecessary.",
    commonMistakes:
      "Do not forget to end the response.",
    realWorld:
      "Frameworks such as Express are built around Node's HTTP capabilities.",
    practicals: [
      makePractical("Create HTTP server", "Create a basic HTTP server.", `import http from "node:http";`, `import http from "node:http";

const server = http.createServer((req, res) => {
  res.end("Hello");
});

server.listen(5000);`, [{ type: "contains", value: "createServer" }]),
      makePractical("Return status code", "Return HTTP 200.", `res.writeHead(200);`, `res.writeHead(200);`, [{ type: "contains", value: "writeHead" }]),
      makePractical("Return JSON", "Return JSON data from the server.", `res.end();`, `res.setHeader("Content-Type", "application/json");
res.end(JSON.stringify({ message: "Success" }));`, [{ type: "contains", value: "application/json" }]),
      makePractical("Handle a route", "Return a response for /users.", `if (req.url === "/users") {

}`, `if (req.url === "/users") {
  res.end("Users");
}`, [{ type: "contains", value: "/users" }]),
      makePractical("Read HTTP method", "Return the request method.", `res.end();`, `res.end(req.method);`, [{ type: "contains", value: "req.method" }]),
      makePractical("Create API response", "Return a users array as JSON.", `const users = [];`, `const users = [{ id: 1, name: "Rahul" }];

res.setHeader("Content-Type", "application/json");
res.end(JSON.stringify(users));`, [{ type: "contains", value: "JSON.stringify" }]),
    ],
    quickChecks: [
      "What does createServer do?",
      "What is req?",
      "What is res?",
      "Why must a response be ended?",
    ],
  }),

  makeTopic({
    id: "creating-node-server",
    title: "Creating a Node.js Server",
    description: "Build and start a reusable backend server.",
    explanation:
      "A Node.js server listens for network requests on a port and executes application logic for incoming requests.",
    why:
      "A server is the foundation for APIs and backend applications.",
    how:
      "The server binds to a port and receives requests through its request handler.",
    syntax:
      `server.listen(5000, () => {
  console.log("Server running");
});`,
    syntaxExplanation:
      "listen binds the server to a network port and optionally executes a callback when the server starts.",
    examples:
      `server.listen(process.env.PORT || 5000);`,
    whenToUse:
      "Use this structure when creating backend services and APIs.",
    commonMistakes:
      "Avoid hard-coding production ports when hosting platforms provide PORT through environment variables.",
    realWorld:
      "Cloud platforms commonly provide a PORT environment variable that the application must listen on.",
    practicals: [
      makePractical("Start a server", "Listen on port 5000.", `server.listen();`, `server.listen(5000);`, [{ type: "contains", value: "5000" }]),
      makePractical("Use environment port", "Use process.env.PORT with a fallback.", `server.listen();`, `server.listen(process.env.PORT || 5000);`, [{ type: "contains", value: "process.env.PORT" }]),
      makePractical("Add startup message", "Print a startup message.", `server.listen(5000, () => {

});`, `server.listen(5000, () => {
  console.log("Server running on port 5000");
});`, [{ type: "contains", value: "Server running" }]),
      makePractical("Handle root route", "Return an API message from /.", `if (req.url === "/") {

}`, `if (req.url === "/") {
  res.end("DevFolio API Running");
}`, [{ type: "contains", value: "DevFolio API Running" }]),
      makePractical("Return JSON health", "Create a health response.", `res.end();`, `res.setHeader("Content-Type", "application/json");
res.end(JSON.stringify({ status: "ok" }));`, [{ type: "contains", value: '"status":"ok"' }]),
      makePractical("Build server module", "Export a server instance.", `export default server;`, `export default server;`, [{ type: "contains", value: "export default" }]),
    ],
    quickChecks: [
      "What does listen do?",
      "Why use process.env.PORT?",
      "What is a health endpoint?",
      "Why should server startup be separated from application logic?",
    ],
  }),

  makeTopic({
    id: "express-introduction",
    title: "Express.js Introduction",
    description: "Learn why Express is widely used for Node.js web applications.",
    explanation:
      "Express is a lightweight web framework for Node.js that simplifies routing, middleware, request handling, and API development.",
    why:
      "Express reduces repetitive HTTP server code and provides a clean structure for backend applications.",
    how:
      "An Express application registers middleware and routes and then listens for HTTP requests.",
    syntax:
      `import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("Hello Express");
});

app.listen(5000);`,
    syntaxExplanation:
      "express creates the application, get registers a GET route, and listen starts the server.",
    examples:
      `app.get("/users", (req, res) => {
  res.json([]);
});`,
    whenToUse:
      "Use Express for REST APIs, backend applications, authentication services, and server-side applications.",
    commonMistakes:
      "Do not forget to register middleware before routes that depend on it.",
    realWorld:
      "Express is commonly used with databases, authentication libraries, validation libraries, and frontend applications.",
    practicals: [
      makePractical("Create Express app", "Initialize an Express application.", `import express from "express";

const app = ;`, `import express from "express";

const app = express();`, [{ type: "contains", value: "express()" }]),
      makePractical("Create GET route", "Create a root GET route.", `app.get("/", (req, res) => {

});`, `app.get("/", (req, res) => {
  res.send("Hello Express");
});`, [{ type: "contains", value: "app.get" }]),
      makePractical("Return JSON", "Return an Express JSON response.", `res.json();`, `res.json({ message: "Success" });`, [{ type: "contains", value: "res.json" }]),
      makePractical("Start Express", "Start the application on port 5000.", `app.listen();`, `app.listen(5000);`, [{ type: "contains", value: "app.listen" }]),
      makePractical("Create users route", "Create /users.", `app.get("/users", (req, res) => {

});`, `app.get("/users", (req, res) => {
  res.json([{ id: 1, name: "Rahul" }]);
});`, [{ type: "contains", value: "/users" }]),
      makePractical("Create health endpoint", "Create /health.", `app.get("/health", (req, res) => {

});`, `app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});`, [{ type: "contains", value: "/health" }]),
    ],
    quickChecks: [
      "What is Express?",
      "What does express() return?",
      "What does app.get do?",
      "Why use Express instead of raw HTTP?",
    ],
  }),

  makeTopic({
    id: "express-application-structure",
    title: "Express Application Structure",
    description: "Organize Express applications into maintainable modules.",
    explanation:
      "A maintainable Express application separates routes, controllers, services, middleware, configuration, and database logic.",
    why:
      "Separation of responsibilities makes backend applications easier to test and maintain.",
    how:
      "Routes define endpoints, controllers handle requests, services contain business logic, and middleware handles cross-cutting concerns.",
    syntax:
      `src/
  routes/
  controllers/
  services/
  middleware/
  config/
  server.js`,
    syntaxExplanation:
      "Each folder represents a responsibility rather than putting the entire backend into one file.",
    examples:
      `app.use("/api/users", userRoutes);`,
    whenToUse:
      "Use this structure as soon as an Express project becomes larger than a small demonstration.",
    commonMistakes:
      "Avoid putting database queries, authentication, and all route logic into one huge server.js file.",
    realWorld:
      "Professional APIs commonly use layered structures with routes, controllers, services, and middleware.",
    practicals: [
      makePractical("Create routes folder", "Define a route module.", `const router = ;`, `import express from "express";

const router = express.Router();

export default router;`, [{ type: "contains", value: "express.Router" }]),
      makePractical("Create controller", "Create a controller function.", `export const getUsers = (req, res) => {

};`, `export const getUsers = (req, res) => {
  res.json([]);
};`, [{ type: "contains", value: "getUsers" }]),
      makePractical("Create service", "Create a service function.", `export const findUsers = async () => {

};`, `export const findUsers = async () => {
  return [];
};`, [{ type: "contains", value: "findUsers" }]),
      makePractical("Mount router", "Mount user routes under /api/users.", `app.use();`, `app.use("/api/users", userRoutes);`, [{ type: "contains", value: "/api/users" }]),
      makePractical("Create middleware folder", "Create a request logger middleware.", `export const logger = (req, res, next) => {

};`, `export const logger = (req, res, next) => {
  console.log(req.method, req.originalUrl);
  next();
};`, [{ type: "contains", value: "next()" }]),
      makePractical("Create configuration", "Create a configuration object.", `const config = {};`, `const config = {
  port: process.env.PORT || 5000,
  environment: process.env.NODE_ENV || "development"
};

export default config;`, [{ type: "contains", value: "process.env.NODE_ENV" }]),
    ],
    quickChecks: [
      "Why separate controllers and services?",
      "What belongs in routes?",
      "What is middleware?",
      "Why avoid a huge server.js file?",
    ],
  }),

  makeTopic({
    id: "express-routes-parameters",
    title: "Routes & Route Parameters",
    description: "Create Express routes with dynamic URL parameters.",
    explanation:
      "Express routes map HTTP methods and URL patterns to handler functions. Route parameters capture dynamic values from URLs.",
    why:
      "Dynamic routes allow APIs to address individual resources such as users, products, or posts.",
    how:
      "Parameters are declared using a colon and accessed through req.params.",
    syntax:
      `app.get("/users/:id", (req, res) => {
  res.json({ id: req.params.id });
});`,
    syntaxExplanation:
      ":id defines a dynamic parameter and req.params.id contains its value.",
    examples:
      `app.get("/products/:productId", (req, res) => {
  const { productId } = req.params;
  res.json({ productId });
});`,
    whenToUse:
      "Use route parameters for resource identifiers.",
    commonMistakes:
      "Do not confuse route parameters with query parameters.",
    realWorld:
      "REST APIs use routes such as /users/:id and /orders/:orderId extensively.",
    practicals: [
      makePractical("Create parameter route", "Create /users/:id.", `app.get("/users/:id", (req, res) => {

});`, `app.get("/users/:id", (req, res) => {
  res.json({ id: req.params.id });
});`, [{ type: "contains", value: "req.params.id" }]),
      makePractical("Read product ID", "Read productId from params.", `const { productId } = req.params;`, `const { productId } = req.params;
res.json({ productId });`, [{ type: "contains", value: "productId" }]),
      makePractical("Create nested route", "Create /users/:userId/posts.", `app.get("", (req, res) => {

});`, `app.get("/users/:userId/posts", (req, res) => {
  res.json({ userId: req.params.userId });
});`, [{ type: "contains", value: "userId" }]),
      makePractical("Validate parameter", "Reject an invalid numeric ID.", `const id = Number(req.params.id);`, `const id = Number(req.params.id);

if (Number.isNaN(id)) {
  return res.status(400).json({ message: "Invalid ID" });
}`, [{ type: "contains", value: "Number.isNaN" }]),
      makePractical("Use multiple parameters", "Create a route containing two parameters.", `app.get("", (req, res) => {

});`, `app.get("/users/:userId/orders/:orderId", (req, res) => {
  res.json(req.params);
});`, [{ type: "contains", value: "orderId" }]),
      makePractical("Create resource route", "Create a DELETE route for a user.", `app.delete("", (req, res) => {

});`, `app.delete("/users/:id", (req, res) => {
  res.status(204).send();
});`, [{ type: "contains", value: "app.delete" }]),
    ],
    quickChecks: [
      "What is a route parameter?",
      "Where are route parameters stored?",
      "How do query parameters differ?",
      "Why are resource IDs commonly route parameters?",
    ],
  }),

  makeTopic({
    id: "request-response-objects",
    title: "Request & Response Objects",
    description: "Work with Express request and response data.",
    explanation:
      "The Express request object contains information about an incoming request, while the response object provides methods for sending the result.",
    why:
      "Backend APIs need request data to process operations and response methods to communicate results.",
    how:
      "Express builds req and res objects for every request and passes them to route handlers.",
    syntax:
      `app.post("/users", (req, res) => {
  console.log(req.body);
  res.status(201).json(req.body);
});`,
    syntaxExplanation:
      "req.body contains parsed request data when body-parsing middleware is enabled. res.status and res.json create the response.",
    examples:
      `res.status(404).json({
  message: "User not found"
});`,
    whenToUse:
      "Use req for input and request metadata and res for status codes and response bodies.",
    commonMistakes:
      "Do not send multiple responses for one request.",
    realWorld:
      "Every Express API endpoint uses request and response objects.",
    practicals: [
      makePractical("Read request method", "Return the request method.", `res.send();`, `res.send(req.method);`, [{ type: "contains", value: "req.method" }]),
      makePractical("Read URL", "Return the request URL.", `res.send();`, `res.send(req.originalUrl);`, [{ type: "contains", value: "originalUrl" }]),
      makePractical("Send status", "Return HTTP 201.", `res.status();`, `res.status(201).json({ created: true });`, [{ type: "contains", value: "201" }]),
      makePractical("Send JSON", "Return a JSON response.", `res.json();`, `res.json({ message: "Success" });`, [{ type: "contains", value: "res.json" }]),
      makePractical("Read query", "Read the search query.", `const { search } = req.query;`, `const { search } = req.query;
res.json({ search });`, [{ type: "contains", value: "req.query" }]),
      makePractical("Read headers", "Read an authorization header.", `const token = req.headers.authorization;`, `const token = req.headers.authorization;
res.json({ token });`, [{ type: "contains", value: "req.headers.authorization" }]),
    ],
    quickChecks: [
      "What is req?",
      "What is res?",
      "Where is query data stored?",
      "How do you return JSON?",
    ],
  }),

  makeTopic({
    id: "express-middleware",
    title: "Middleware",
    description: "Understand and create Express middleware.",
    explanation:
      "Middleware functions run during the request-response lifecycle and can inspect requests, modify them, perform authentication, log activity, or stop requests.",
    why:
      "Middleware prevents repeated logic across routes.",
    how:
      "Middleware receives req, res, and next. Calling next passes control to the next middleware or route.",
    syntax:
      `const logger = (req, res, next) => {
  console.log(req.method);
  next();
};

app.use(logger);`,
    syntaxExplanation:
      "next continues the middleware chain.",
    examples:
      `app.use(express.json());`,
    whenToUse:
      "Use middleware for authentication, logging, validation, parsing, CORS, rate limiting, and error handling.",
    commonMistakes:
      "Forgetting next() can leave requests hanging when middleware does not send a response.",
    realWorld:
      "Production Express applications use multiple middleware layers.",
    practicals: [
      makePractical("Create logger", "Log every request method.", `const logger = (req, res, next) => {

};`, `const logger = (req, res, next) => {
  console.log(req.method);
  next();
};`, [{ type: "contains", value: "next()" }]),
      makePractical("Register middleware", "Register logger globally.", `app.use();`, `app.use(logger);`, [{ type: "contains", value: "app.use" }]),
      makePractical("Parse JSON", "Enable JSON request parsing.", `app.use();`, `app.use(express.json());`, [{ type: "contains", value: "express.json" }]),
      makePractical("Create auth middleware", "Reject requests without a token.", `const auth = (req, res, next) => {

};`, `const auth = (req, res, next) => {
  if (!req.headers.authorization) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  next();
};`, [{ type: "contains", value: "401" }]),
      makePractical("Route middleware", "Protect a users route.", `app.get("/users", );`, `app.get("/users", auth, (req, res) => {
  res.json([]);
});`, [{ type: "contains", value: "auth" }]),
      makePractical("Create request timer", "Measure request duration.", `const timer = (req, res, next) => {

};`, `const timer = (req, res, next) => {
  const start = Date.now();

  res.on("finish", () => {
    console.log(Date.now() - start);
  });

  next();
};`, [{ type: "contains", value: "Date.now" }]),
    ],
    quickChecks: [
      "What is middleware?",
      "What are req, res, and next?",
      "What happens if next is never called?",
      "Name two middleware use cases.",
    ],
  }),

  makeTopic({
    id: "static-files-error-handling",
    title: "Static Files & Error Handling",
    description: "Serve static content and handle Express errors correctly.",
    explanation:
      "Express can serve static files and can use centralized error-handling middleware to handle failures consistently.",
    why:
      "Centralized errors prevent duplicated response logic and make APIs easier to maintain.",
    how:
      "express.static serves files while error middleware receives four arguments: err, req, res, next.",
    syntax:
      `app.use(express.static("public"));

app.use((err, req, res, next) => {
  res.status(500).json({
    message: "Internal server error"
  });
});`,
    syntaxExplanation:
      "Static middleware serves files. Error middleware handles errors passed through next(err).",
    examples:
      `app.use("/uploads", express.static("uploads"));`,
    whenToUse:
      "Use static middleware for public assets and centralized error middleware for API failures.",
    commonMistakes:
      "Do not expose sensitive directories as static folders.",
    realWorld:
      "Express applications often serve uploads or frontend assets while using centralized error handling.",
    practicals: [
      makePractical("Serve public files", "Serve the public directory.", `app.use();`, `app.use(express.static("public"));`, [{ type: "contains", value: "express.static" }]),
      makePractical("Serve uploads", "Mount uploads at /uploads.", `app.use("/uploads", );`, `app.use("/uploads", express.static("uploads"));`, [{ type: "contains", value: "uploads" }]),
      makePractical("Create error middleware", "Return a 500 response.", `(err, req, res, next) => {

}`, `(err, req, res, next) => {
  res.status(500).json({
    message: "Internal server error"
  });
}`, [{ type: "contains", value: "500" }]),
      makePractical("Handle not found", "Create a 404 fallback.", `app.use((req, res) => {

});`, `app.use((req, res) => {
  res.status(404).json({
    message: "Route not found"
  });
});`, [{ type: "contains", value: "404" }]),
      makePractical("Forward error", "Forward an error to error middleware.", `next();`, `next(new Error("Database failed"));`, [{ type: "contains", value: "next(new Error" }]),
      makePractical("Hide internal error", "Return a safe production error message.", `res.status(500).json({ message: err.message });`, `res.status(500).json({
  message: "Internal server error"
});`, [{ type: "contains", value: "Internal server error" }]),
    ],
    quickChecks: [
      "What does express.static do?",
      "How many arguments does error middleware receive?",
      "What status code represents an internal server error?",
      "Why avoid exposing sensitive directories?",
    ],
  }),
];

/* =========================================================
   INTERMEDIATE
========================================================= */

const intermediateTopics = [
  makeTopic({
    id: "rest-api-fundamentals",
    title: "REST API Fundamentals",
    description: "Understand resources, HTTP methods, status codes, and REST conventions.",
    explanation:
      "REST is an architectural style for designing network APIs around resources and standard HTTP operations.",
    why:
      "Consistent REST conventions make APIs easier for frontend applications and other clients to consume.",
    how:
      "Resources are represented through URLs and manipulated with methods such as GET, POST, PUT, PATCH, and DELETE.",
    syntax:
      `GET    /api/users
GET    /api/users/10
POST   /api/users
PATCH  /api/users/10
DELETE /api/users/10`,
    syntaxExplanation:
      "The URL identifies the resource while the HTTP method expresses the intended operation.",
    examples:
      `res.status(201).json(newUser);`,
    whenToUse:
      "Use REST conventions when building frontend-backend APIs and public or internal services.",
    commonMistakes:
      "Avoid using random action names in URLs when standard resource-based endpoints are appropriate.",
    realWorld:
      "Most frontend applications communicate with backend systems through REST or similar HTTP APIs.",
    practicals: [
      makePractical("Create users GET", "Create a GET endpoint for users.", `app.get("/api/users", (req, res) => {

});`, `app.get("/api/users", (req, res) => {
  res.json([]);
});`, [{ type: "contains", value: "/api/users" }]),
      makePractical("Create user POST", "Create a POST endpoint.", `app.post("/api/users", (req, res) => {

});`, `app.post("/api/users", (req, res) => {
  res.status(201).json(req.body);
});`, [{ type: "contains", value: "201" }]),
      makePractical("Create update route", "Create a PATCH endpoint.", `app.patch("/api/users/:id", (req, res) => {

});`, `app.patch("/api/users/:id", (req, res) => {
  res.json({ id: req.params.id, ...req.body });
});`, [{ type: "contains", value: "app.patch" }]),
      makePractical("Create delete route", "Create a DELETE endpoint.", `app.delete("/api/users/:id", (req, res) => {

});`, `app.delete("/api/users/:id", (req, res) => {
  res.status(204).send();
});`, [{ type: "contains", value: "204" }]),
      makePractical("Return not found", "Return 404 when a resource is missing.", `res.status();`, `res.status(404).json({
  message: "User not found"
});`, [{ type: "contains", value: "404" }]),
      makePractical("Create API response", "Return a consistent API response object.", `res.json({});`, `res.json({
  success: true,
  data: []
});`, [{ type: "contains", value: "success" }]),
    ],
    quickChecks: [
      "What does REST mean?",
      "When should POST be used?",
      "What does 201 mean?",
      "What does 204 mean?",
    ],
  }),

  makeTopic({
    id: "controllers-services",
    title: "Controllers & Services",
    description: "Separate HTTP handling from business logic.",
    explanation:
      "Controllers coordinate HTTP requests and responses, while services contain reusable business logic.",
    why:
      "This separation makes applications easier to test and maintain.",
    how:
      "A route calls a controller, and the controller can call a service to perform application logic.",
    syntax:
      `export const createUser = async (req, res, next) => {
  const user = await userService.create(req.body);
  res.status(201).json(user);
};`,
    syntaxExplanation:
      "The controller handles HTTP details while the service performs the actual user creation logic.",
    examples:
      `const user = await userService.findById(req.params.id);`,
    whenToUse:
      "Use controllers and services as API complexity grows.",
    commonMistakes:
      "Avoid duplicating the same business logic across multiple controllers.",
    realWorld:
      "Large Express APIs commonly separate routes, controllers, services, repositories, and models.",
    practicals: [
      makePractical("Create controller", "Create a user controller.", `export const getUsers = async (req, res) => {

};`, `export const getUsers = async (req, res) => {
  const users = await userService.findAll();
  res.json(users);
};`, [{ type: "contains", value: "userService" }]),
      makePractical("Create service", "Create a findAll service.", `export const findAll = async () => {

};`, `export const findAll = async () => {
  return [];
};`, [{ type: "contains", value: "findAll" }]),
      makePractical("Connect controller", "Call the service from the controller.", `const users = await userService.findAll();`, `const users = await userService.findAll();
res.json(users);`, [{ type: "contains", value: "findAll" }]),
      makePractical("Handle service error", "Forward service errors.", `try {

} catch (error) {

}`, `try {
  const user = await userService.findById(req.params.id);
  res.json(user);
} catch (error) {
  next(error);
}`, [{ type: "contains", value: "next(error)" }]),
      makePractical("Create update service", "Create a service for updating a user.", `export const updateUser = async (id, data) => {

};`, `export const updateUser = async (id, data) => {
  return {
    id,
    ...data
  };
};`, [{ type: "contains", value: "updateUser" }]),
      makePractical("Create delete service", "Create a service for deleting a user.", `export const deleteUser = async (id) => {

};`, `export const deleteUser = async (id) => {
  return { deleted: id };
};`, [{ type: "contains", value: "deleteUser" }]),
    ],
    quickChecks: [
      "What belongs in a controller?",
      "What belongs in a service?",
      "Why separate them?",
      "How does a route connect to a controller?",
    ],
  }),

  makeTopic({
    id: "crud-api-development",
    title: "CRUD API Development",
    description: "Build Create, Read, Update, and Delete API operations.",
    explanation:
      "CRUD represents the four basic data operations: create, read, update, and delete.",
    why:
      "Most database-backed applications require CRUD operations.",
    how:
      "HTTP methods are mapped to database operations through controllers and services.",
    syntax:
      `POST   /users
GET    /users
GET    /users/:id
PATCH  /users/:id
DELETE /users/:id`,
    syntaxExplanation:
      "Each endpoint performs a specific operation against a resource.",
    examples:
      `app.post("/users", createUser);
app.get("/users", getUsers);`,
    whenToUse:
      "CRUD is the foundation for user, product, order, post, and many other resource APIs.",
    commonMistakes:
      "Do not return sensitive database fields directly.",
    realWorld:
      "Admin dashboards and web applications frequently depend on CRUD APIs.",
    practicals: [
      makePractical("Create record", "Create a POST route.", `app.post("/products", (req, res) => {

});`, `app.post("/products", (req, res) => {
  res.status(201).json(req.body);
});`, [{ type: "contains", value: "201" }]),
      makePractical("Read records", "Return a product collection.", `app.get("/products", (req, res) => {

});`, `app.get("/products", (req, res) => {
  res.json([]);
});`, [{ type: "contains", value: "res.json" }]),
      makePractical("Read one", "Return a product by ID.", `app.get("/products/:id", (req, res) => {

});`, `app.get("/products/:id", (req, res) => {
  res.json({ id: req.params.id });
});`, [{ type: "contains", value: "req.params.id" }]),
      makePractical("Update record", "Update a product.", `app.patch("/products/:id", (req, res) => {

});`, `app.patch("/products/:id", (req, res) => {
  res.json({
    id: req.params.id,
    ...req.body
  });
});`, [{ type: "contains", value: "app.patch" }]),
      makePractical("Delete record", "Delete a product.", `app.delete("/products/:id", (req, res) => {

});`, `app.delete("/products/:id", (req, res) => {
  res.status(204).send();
});`, [{ type: "contains", value: "204" }]),
      makePractical("Handle missing record", "Return 404 for a missing record.", `const product = null;`, `const product = null;

if (!product) {
  return res.status(404).json({
    message: "Product not found"
  });
}`, [{ type: "contains", value: "Product not found" }]),
    ],
    quickChecks: [
      "What does CRUD stand for?",
      "Which method normally creates data?",
      "Which method normally deletes data?",
      "Why should missing resources return 404?",
    ],
  }),

  makeTopic({
    id: "request-validation",
    title: "Request Validation",
    description: "Validate API input before processing it.",
    explanation:
      "Request validation checks whether incoming data has the correct type, structure, and required fields.",
    why:
      "Validation prevents invalid data from reaching business logic and databases.",
    how:
      "Middleware or schema libraries inspect req.body, req.params, and req.query before controllers execute.",
    syntax:
      `if (!req.body.email) {
  return res.status(400).json({
    message: "Email is required"
  });
}`,
    syntaxExplanation:
      "Invalid input should normally result in a 400 Bad Request response.",
    examples:
      `if (typeof req.body.age !== "number") {
  return res.status(400).json({
    message: "Age must be a number"
  });
}`,
    whenToUse:
      "Validate every external input before using it in application logic.",
    commonMistakes:
      "Do not trust frontend validation alone.",
    realWorld:
      "Production APIs commonly use libraries such as Zod, Joi, Yup, or express-validator.",
    practicals: [
      makePractical("Require name", "Reject requests without a name.", `if (!req.body.name) {

}`, `if (!req.body.name) {
  return res.status(400).json({
    message: "Name is required"
  });
}`, [{ type: "contains", value: "400" }]),
      makePractical("Validate email", "Check that an email contains @.", `if (!req.body.email.includes("@")) {

}`, `if (!req.body.email || !req.body.email.includes("@")) {
  return res.status(400).json({
    message: "Valid email is required"
  });
}`, [{ type: "contains", value: "Valid email" }]),
      makePractical("Validate number", "Validate an age field.", `if (typeof req.body.age !== "number") {

}`, `if (typeof req.body.age !== "number") {
  return res.status(400).json({
    message: "Age must be a number"
  });
}`, [{ type: "contains", value: "number" }]),
      makePractical("Validate route ID", "Reject a non-numeric ID.", `const id = Number(req.params.id);`, `const id = Number(req.params.id);

if (!Number.isInteger(id)) {
  return res.status(400).json({
    message: "Invalid ID"
  });
}`, [{ type: "contains", value: "Number.isInteger" }]),
      makePractical("Validate password", "Require a minimum password length.", `if (req.body.password.length < 8) {

}`, `if (!req.body.password || req.body.password.length < 8) {
  return res.status(400).json({
    message: "Password must contain at least 8 characters"
  });
}`, [{ type: "contains", value: "8 characters" }]),
      makePractical("Create validation middleware", "Validate required user fields.", `const validateUser = (req, res, next) => {

};`, `const validateUser = (req, res, next) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      message: "Name and email are required"
    });
  }

  next();
};`, [{ type: "contains", value: "validateUser" }]),
    ],
    quickChecks: [
      "Why validate server-side?",
      "What status code represents invalid input?",
      "What should validation middleware do after valid input?",
      "Why should frontend validation not be trusted alone?",
    ],
  }),

  makeTopic({
    id: "async-node-programming",
    title: "Async Programming in Node.js",
    description: "Work with callbacks, promises, and asynchronous operations.",
    explanation:
      "Node.js applications frequently perform asynchronous file, network, and database operations.",
    why:
      "Asynchronous operations prevent unnecessary blocking while waiting for I/O.",
    how:
      "Callbacks, promises, and async/await provide different ways to handle asynchronous results.",
    syntax:
      `const load = async () => {
  const result = await Promise.resolve("Done");
  return result;
};`,
    syntaxExplanation:
      "async functions return promises and await pauses that function until a promise settles.",
    examples:
      `async function getData() {
  try {
    return await fetchData();
  } catch (error) {
    console.error(error);
  }
}`,
    whenToUse:
      "Use async/await for database queries, API calls, filesystem operations, and other asynchronous work.",
    commonMistakes:
      "Do not forget to await promises when the result is required before continuing.",
    realWorld:
      "Almost every production Node.js API uses asynchronous programming.",
    practicals: [
      makePractical("Create Promise", "Return a resolved promise.", `const task = new Promise((resolve) => {

});`, `const task = new Promise((resolve) => {
  resolve("Completed");
});`, [{ type: "contains", value: "resolve" }]),
      makePractical("Use then", "Read a promise result.", `task.then();`, `task.then((result) => {
  console.log(result);
});`, [{ type: "contains", value: "then" }]),
      makePractical("Use async", "Create an async function.", `async function run() {

}`, `async function run() {
  return "Done";
}`, [{ type: "contains", value: "async function" }]),
      makePractical("Use await", "Await a promise.", `const result = await task;`, `const result = await task;
console.log(result);`, [{ type: "contains", value: "await" }]),
      makePractical("Handle async error", "Use try/catch around an awaited operation.", `try {

} catch (error) {

}`, `try {
  const result = await task;
  console.log(result);
} catch (error) {
  console.error(error);
}`, [{ type: "contains", value: "catch" }]),
      makePractical("Run two tasks", "Run two independent promises concurrently.", `const results = await Promise.all([]);`, `const results = await Promise.all([
  fetchUsers(),
  fetchProducts()
]);`, [{ type: "contains", value: "Promise.all" }]),
    ],
    quickChecks: [
      "Why is asynchronous programming important?",
      "What does async do?",
      "What does await do?",
      "What does Promise.all do?",
    ],
  }),

  makeTopic({
    id: "error-handling-patterns",
    title: "Error Handling Patterns",
    description: "Handle synchronous and asynchronous errors consistently.",
    explanation:
      "Backend applications must detect, classify, log, and safely respond to failures.",
    why:
      "Good error handling prevents crashes and provides useful responses without exposing sensitive information.",
    how:
      "Errors can be handled using try/catch, next(error), custom error classes, and centralized error middleware.",
    syntax:
      `try {
  await operation();
} catch (error) {
  next(error);
}`,
    syntaxExplanation:
      "The caught error is passed to centralized Express error middleware.",
    examples:
      `class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}`,
    whenToUse:
      "Use centralized error handling for production APIs.",
    commonMistakes:
      "Do not send stack traces or internal database errors to users in production.",
    realWorld:
      "Production APIs commonly distinguish validation, authentication, authorization, not-found, and server errors.",
    practicals: [
      makePractical("Catch error", "Catch a failed asynchronous operation.", `try {
  await operation();
} catch (error) {

}`, `try {
  await operation();
} catch (error) {
  console.error(error);
}`, [{ type: "contains", value: "catch" }]),
      makePractical("Forward error", "Pass an error to Express.", `catch (error) {
  
}`, `catch (error) {
  next(error);
}`, [{ type: "contains", value: "next(error)" }]),
      makePractical("Create AppError", "Create an application error class.", `class AppError extends Error {

}`, `class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}`, [{ type: "contains", value: "statusCode" }]),
      makePractical("Return safe error", "Create a safe 500 response.", `res.status(500).json({});`, `res.status(500).json({
  message: "Internal server error"
});`, [{ type: "contains", value: "Internal server error" }]),
      makePractical("Handle 404", "Create a not-found error.", `return next(new AppError());`, `return next(new AppError("User not found", 404));`, [{ type: "contains", value: "404" }]),
      makePractical("Centralize errors", "Create Express error middleware.", `(err, req, res, next) => {

}`, `(err, req, res, next) => {
  const status = err.statusCode || 500;

  res.status(status).json({
    message: err.message || "Internal server error"
  });
}`, [{ type: "contains", value: "statusCode" }]),
    ],
    quickChecks: [
      "Why centralize error handling?",
      "What does next(error) do?",
      "Why hide internal errors?",
      "What is a custom error class?",
    ],
  }),

  makeTopic({
    id: "environment-variables",
    title: "Environment Variables",
    description: "Manage configuration and secrets outside application source code.",
    explanation:
      "Environment variables provide configuration values such as ports, database URLs, API keys, and secret keys without hard-coding them.",
    why:
      "Separating configuration from source code improves security and makes applications easier to deploy in different environments.",
    how:
      "Node.js exposes environment variables through process.env.",
    syntax:
      `const port = process.env.PORT || 5000;`,
    syntaxExplanation:
      "process.env.PORT reads the PORT environment variable and falls back to 5000.",
    examples:
      `const mongoUrl = process.env.MONGO_URI;`,
    whenToUse:
      "Use environment variables for secrets and environment-specific configuration.",
    commonMistakes:
      "Never commit .env files containing production secrets to Git.",
    realWorld:
      "Cloud deployments use environment configuration for database URLs, tokens, credentials, and runtime settings.",
    practicals: [
      makePractical("Read PORT", "Read PORT with a fallback.", `const port = ;`, `const port = process.env.PORT || 5000;`, [{ type: "contains", value: "process.env.PORT" }]),
      makePractical("Read database URL", "Read MONGO_URI.", `const mongoUri = ;`, `const mongoUri = process.env.MONGO_URI;`, [{ type: "contains", value: "MONGO_URI" }]),
      makePractical("Read JWT secret", "Read JWT_SECRET.", `const secret = ;`, `const secret = process.env.JWT_SECRET;`, [{ type: "contains", value: "JWT_SECRET" }]),
      makePractical("Create .env example", "Define development configuration.", `PORT=5000`, `PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/app`, [{ type: "contains", value: "NODE_ENV" }]),
      makePractical("Protect configuration", "Create a configuration module.", `const config = {};`, `const config = {
  port: Number(process.env.PORT || 5000),
  jwtSecret: process.env.JWT_SECRET
};

export default config;`, [{ type: "contains", value: "jwtSecret" }]),
      makePractical("Validate required secret", "Fail when JWT_SECRET is missing.", `if (!process.env.JWT_SECRET) {

}`, `if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET is required");
}`, [{ type: "contains", value: "JWT_SECRET is required" }]),
    ],
    quickChecks: [
      "What is process.env?",
      "Why use environment variables?",
      "Should .env be committed?",
      "Name two values that should be environment variables.",
    ],
  }),

  makeTopic({
    id: "logging-debugging",
    title: "Logging & Debugging",
    description: "Diagnose backend problems using logs and debugging tools.",
    explanation:
      "Logging records useful application events, errors, and operational information.",
    why:
      "Backend systems need observable behavior to diagnose failures and performance problems.",
    how:
      "Developers can use console methods, structured loggers, debugger tools, and request logging middleware.",
    syntax:
      `console.info("Server started");
console.error("Database connection failed");`,
    syntaxExplanation:
      "Different console methods communicate different types of runtime information.",
    examples:
      `console.log({
  method: req.method,
  path: req.originalUrl
});`,
    whenToUse:
      "Use logs during development and structured logging in production.",
    commonMistakes:
      "Do not log passwords, JWTs, API keys, or other sensitive information.",
    realWorld:
      "Production services send structured logs to monitoring platforms for troubleshooting.",
    practicals: [
      makePractical("Log startup", "Log when the server starts.", `console.log("");`, `console.log("Server started");`, [{ type: "contains", value: "Server started" }]),
      makePractical("Log errors", "Use console.error for failures.", `console.error();`, `console.error("Database connection failed");`, [{ type: "contains", value: "console.error" }]),
      makePractical("Log request", "Log HTTP method and URL.", `console.log();`, `console.log(req.method, req.originalUrl);`, [{ type: "contains", value: "originalUrl" }]),
      makePractical("Create request ID", "Generate a request identifier.", `const requestId = ;`, `const requestId = crypto.randomUUID();
console.log({ requestId });`, [{ type: "contains", value: "requestId" }]),
      makePractical("Log structured data", "Log an object instead of a long string.", `console.log({});`, `console.log({
  event: "user.created",
  userId: user.id
});`, [{ type: "contains", value: "user.created" }]),
      makePractical("Debug a variable", "Print a value during development.", `const total = 100;

console.log();`, `const total = 100;

console.log("Total:", total);`, [{ type: "contains", value: "total" }]),
    ],
    quickChecks: [
      "Why are logs important?",
      "What should never be logged?",
      "Why use structured logs?",
      "What is debugging?",
    ],
  }),
];

/* =========================================================
   ADVANCED
========================================================= */

const advancedTopics = [
  makeTopic({
    id: "express-authentication",
    title: "Express Authentication",
    description: "Understand authentication flows in Express APIs.",
    explanation:
      "Authentication verifies the identity of a user or client before protected resources are accessed.",
    why:
      "Applications need to distinguish authenticated users from anonymous requests.",
    how:
      "A client provides credentials, the server verifies them, and a session or token represents the authenticated state.",
    syntax:
      `app.post("/login", async (req, res) => {
  // verify credentials
});`,
    syntaxExplanation:
      "A login endpoint accepts credentials and establishes authenticated state after verification.",
    examples:
      `if (!user) {
  return res.status(401).json({
    message: "Invalid credentials"
  });
}`,
    whenToUse:
      "Use authentication for user accounts, dashboards, private APIs, and administrative features.",
    commonMistakes:
      "Never store plaintext passwords.",
    realWorld:
      "Authentication is commonly implemented using secure cookies, sessions, or JWT-based access tokens.",
    practicals: [
      makePractical("Create login route", "Create a POST /login endpoint.", `app.post("/login", (req, res) => {

});`, `app.post("/login", (req, res) => {
  res.json({ message: "Login endpoint" });
});`, [{ type: "contains", value: "/login" }]),
      makePractical("Return unauthorized", "Return 401 for invalid credentials.", `res.status().json({});`, `res.status(401).json({
  message: "Invalid credentials"
});`, [{ type: "contains", value: "401" }]),
      makePractical("Create auth middleware", "Protect a route using authentication middleware.", `const requireAuth = (req, res, next) => {

};`, `const requireAuth = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      message: "Authentication required"
    });
  }

  next();
};`, [{ type: "contains", value: "requireAuth" }]),
      makePractical("Protect dashboard", "Protect /dashboard.", `app.get("/dashboard", );`, `app.get("/dashboard", requireAuth, (req, res) => {
  res.json({ message: "Private dashboard" });
});`, [{ type: "contains", value: "requireAuth" }]),
      makePractical("Attach user", "Attach an authenticated user to req.", `req.user = ;`, `req.user = {
  id: user.id,
  email: user.email
};`, [{ type: "contains", value: "req.user" }]),
      makePractical("Create logout route", "Create a logout endpoint.", `app.post("/logout", (req, res) => {

});`, `app.post("/logout", (req, res) => {
  res.json({ message: "Logged out" });
});`, [{ type: "contains", value: "/logout" }]),
    ],
    quickChecks: [
      "What is authentication?",
      "What status code means unauthenticated?",
      "Why should passwords never be stored plainly?",
      "What is authentication middleware?",
    ],
  }),

  makeTopic({
    id: "jwt-authentication",
    title: "JWT Authentication",
    description: "Use JSON Web Tokens for stateless authentication.",
    explanation:
      "A JSON Web Token contains signed claims that a server can verify to authenticate a client.",
    why:
      "JWTs are commonly used for APIs where clients need a portable authentication token.",
    how:
      "The server signs a token after successful login. The client sends it with subsequent requests and middleware verifies it.",
    syntax:
      `const token = jwt.sign(
  { userId: user.id },
  process.env.JWT_SECRET,
  { expiresIn: "1h" }
);`,
    syntaxExplanation:
      "The payload is signed using a secret and an expiration time.",
    examples:
      `const decoded = jwt.verify(token, process.env.JWT_SECRET);`,
    whenToUse:
      "Use JWT authentication when a stateless token-based API architecture is appropriate.",
    commonMistakes:
      "Never place passwords or highly sensitive information inside JWT payloads.",
    realWorld:
      "JWTs are commonly used in frontend-backend applications and service-to-service authentication.",
    practicals: [
      makePractical("Sign token", "Create a JWT containing userId.", `const token = jwt.sign();`, `const token = jwt.sign(
  { userId: user.id },
  process.env.JWT_SECRET,
  { expiresIn: "1h" }
);`, [{ type: "contains", value: "jwt.sign" }]),
      makePractical("Verify token", "Verify a JWT.", `const decoded = jwt.verify();`, `const decoded = jwt.verify(
  token,
  process.env.JWT_SECRET
);`, [{ type: "contains", value: "jwt.verify" }]),
      makePractical("Read authorization header", "Extract a bearer token.", `const auth = req.headers.authorization;`, `const auth = req.headers.authorization;

const token = auth?.startsWith("Bearer ")
  ? auth.slice(7)
  : null;`, [{ type: "contains", value: "Bearer" }]),
      makePractical("Create JWT middleware", "Verify the bearer token.", `const requireAuth = async (req, res, next) => {

};`, `const requireAuth = async (req, res, next) => {
  const auth = req.headers.authorization;

  if (!auth?.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Missing token"
    });
  }

  const token = auth.slice(7);
  req.user = jwt.verify(token, process.env.JWT_SECRET);

  next();
};`, [{ type: "contains", value: "jwt.verify" }]),
      makePractical("Set expiration", "Create a token that expires in one hour.", `jwt.sign(payload, secret, {});`, `jwt.sign(payload, secret, {
  expiresIn: "1h"
});`, [{ type: "contains", value: "expiresIn" }]),
      makePractical("Handle invalid JWT", "Return 401 when token verification fails.", `try {

} catch (error) {

}`, `try {
  req.user = jwt.verify(token, process.env.JWT_SECRET);
  next();
} catch {
  res.status(401).json({
    message: "Invalid token"
  });
}`, [{ type: "contains", value: "Invalid token" }]),
    ],
    quickChecks: [
      "What is JWT?",
      "What does jwt.sign do?",
      "What does jwt.verify do?",
      "Why should JWT payloads not contain passwords?",
    ],
  }),

  makeTopic({
    id: "authorization-roles",
    title: "Authorization & Roles",
    description: "Control access based on permissions and user roles.",
    explanation:
      "Authorization determines what an authenticated user is allowed to do.",
    why:
      "Authentication alone does not determine whether a user can perform an operation.",
    how:
      "Middleware checks user permissions or roles before allowing a request to continue.",
    syntax:
      `const requireRole = (role) => (req, res, next) => {
  if (req.user.role !== role) {
    return res.status(403).json({
      message: "Forbidden"
    });
  }

  next();
};`,
    syntaxExplanation:
      "A role middleware checks the authenticated user's role and rejects unauthorized access.",
    examples:
      `app.delete(
  "/users/:id",
  requireRole("admin"),
  deleteUser
);`,
    whenToUse:
      "Use authorization for admin panels, role-specific operations, and protected resources.",
    commonMistakes:
      "Do not confuse 401 Unauthorized with 403 Forbidden.",
    realWorld:
      "Applications often use roles such as admin, recruiter, student, manager, or user.",
    practicals: [
      makePractical("Check admin role", "Allow only admin users.", `if (req.user.role !== "admin") {

}`, `if (req.user.role !== "admin") {
  return res.status(403).json({
    message: "Forbidden"
  });
}`, [{ type: "contains", value: "403" }]),
      makePractical("Create role middleware", "Create a reusable role checker.", `const requireRole = (role) => (req, res, next) => {

};`, `const requireRole = (role) => (req, res, next) => {
  if (req.user.role !== role) {
    return res.status(403).json({
      message: "Forbidden"
    });
  }

  next();
};`, [{ type: "contains", value: "requireRole" }]),
      makePractical("Protect admin route", "Protect an admin endpoint.", `app.delete("/users/:id", );`, `app.delete(
  "/users/:id",
  requireRole("admin"),
  deleteUser
);`, [{ type: "contains", value: 'requireRole("admin")' }]),
      makePractical("Support multiple roles", "Allow admin or manager.", `const allowedRoles = [];`, `const allowedRoles = ["admin", "manager"];

if (!allowedRoles.includes(req.user.role)) {
  return res.status(403).json({
    message: "Forbidden"
  });
}`, [{ type: "contains", value: "includes" }]),
      makePractical("Check permission", "Check a user permission.", `if (!req.user.permissions.includes("")) {

}`, `if (!req.user.permissions.includes("users:delete")) {
  return res.status(403).json({
    message: "Missing permission"
  });
}`, [{ type: "contains", value: "users:delete" }]),
      makePractical("Create ownership check", "Allow users to edit their own records.", `if (req.user.id !== resource.userId) {

}`, `if (req.user.id !== resource.userId) {
  return res.status(403).json({
    message: "You do not own this resource"
  });
}`, [{ type: "contains", value: "resource.userId" }]),
    ],
    quickChecks: [
      "What is authorization?",
      "What does 403 mean?",
      "How does authorization differ from authentication?",
      "What is role-based access control?",
    ],
  }),

  makeTopic({
    id: "api-security",
    title: "API Security",
    description: "Apply fundamental security practices to Express APIs.",
    explanation:
      "API security protects authentication credentials, user data, endpoints, and application infrastructure from misuse.",
    why:
      "Public APIs are exposed to untrusted clients and must validate and restrict incoming requests.",
    how:
      "Security is implemented through validation, authentication, authorization, secure headers, rate limits, safe error handling, and dependency management.",
    syntax:
      `app.use(helmet());`,
    syntaxExplanation:
      "Security middleware can add protective HTTP headers.",
    examples:
      `if (!req.body.email) {
  return res.status(400).json({
    message: "Invalid input"
  });
}`,
    whenToUse:
      "Security should be considered for every production API.",
    commonMistakes:
      "Do not rely on frontend restrictions to protect backend resources.",
    realWorld:
      "Production APIs use multiple layers of security rather than one security mechanism.",
    practicals: [
      makePractical("Validate input", "Reject an empty request body.", `if (!req.body) {

}`, `if (!req.body || Object.keys(req.body).length === 0) {
  return res.status(400).json({
    message: "Request body is required"
  });
}`, [{ type: "contains", value: "Object.keys" }]),
      makePractical("Add Helmet", "Register Helmet middleware.", `app.use();`, `app.use(helmet());`, [{ type: "contains", value: "helmet" }]),
      makePractical("Restrict methods", "Reject unsupported methods.", `if (!["GET", "POST"].includes(req.method)) {

}`, `if (!["GET", "POST"].includes(req.method)) {
  return res.status(405).json({
    message: "Method not allowed"
  });
}`, [{ type: "contains", value: "405" }]),
      makePractical("Limit request body", "Configure a JSON body size limit.", `app.use(express.json({ limit: "" }));`, `app.use(express.json({ limit: "1mb" }));`, [{ type: "contains", value: "1mb" }]),
      makePractical("Hide error details", "Return a generic production error.", `res.status(500).json({});`, `res.status(500).json({
  message: "Internal server error"
});`, [{ type: "contains", value: "Internal server error" }]),
      makePractical("Protect sensitive fields", "Remove password from a response.", `const { password, ...safeUser } = user;`, `const { password, ...safeUser } = user;

res.json(safeUser);`, [{ type: "contains", value: "safeUser" }]),
    ],
    quickChecks: [
      "Why is API security important?",
      "Why validate backend input?",
      "What does Helmet provide?",
      "Why should passwords never be returned?",
    ],
  }),

  makeTopic({
    id: "rate-limiting-cors",
    title: "Rate Limiting & CORS",
    description: "Control request frequency and browser cross-origin access.",
    explanation:
      "Rate limiting restricts how frequently a client can make requests. CORS controls which browser origins can access an API.",
    why:
      "These mechanisms reduce abuse and make browser access more controlled.",
    how:
      "Rate-limit middleware counts requests, while CORS middleware evaluates request origins.",
    syntax:
      `app.use(cors({
  origin: "http://localhost:5173"
}));`,
    syntaxExplanation:
      "The origin option limits browser requests to the specified origin.",
    examples:
      `const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100
});`,
    whenToUse:
      "Use rate limits on public APIs and configure CORS according to frontend deployment domains.",
    commonMistakes:
      "Do not use wildcard CORS with credentials.",
    realWorld:
      "Production APIs commonly restrict browser origins and apply rate limits to authentication and public endpoints.",
    practicals: [
      makePractical("Configure CORS", "Allow a frontend origin.", `app.use(cors({ origin: "" }));`, `app.use(cors({
  origin: "http://localhost:5173"
}));`, [{ type: "contains", value: "localhost:5173" }]),
      makePractical("Create rate limiter", "Limit requests to 100 per window.", `const limiter = rateLimit({});`, `const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100
});`, [{ type: "contains", value: "windowMs" }]),
      makePractical("Protect login", "Apply the limiter to login.", `app.post("/login", );`, `app.post("/login", limiter, login);`, [{ type: "contains", value: "limiter" }]),
      makePractical("Allow multiple origins", "Check an allowed origin list.", `const allowedOrigins = [];`, `const allowedOrigins = [
  "http://localhost:5173",
  "https://devfolio.example"
];`, [{ type: "contains", value: "devfolio.example" }]),
      makePractical("Configure credentials", "Enable credentialed requests.", `app.use(cors({}));`, `app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));`, [{ type: "contains", value: "credentials" }]),
      makePractical("Return rate error", "Return 429 when a client exceeds the limit.", `res.status().json({});`, `res.status(429).json({
  message: "Too many requests"
});`, [{ type: "contains", value: "429" }]),
    ],
    quickChecks: [
      "What is rate limiting?",
      "What does CORS control?",
      "What does HTTP 429 mean?",
      "Why can wildcard CORS be dangerous with credentials?",
    ],
  }),

  makeTopic({
    id: "file-uploads",
    title: "File Uploads",
    description: "Handle multipart file uploads in Express applications.",
    explanation:
      "File uploads allow clients to send documents, images, resumes, and other binary files to a backend.",
    why:
      "Many applications need users to upload profile images, resumes, certificates, and project files.",
    how:
      "Multipart form data is parsed using libraries such as Multer, after which the server validates and stores the uploaded file.",
    syntax:
      `const upload = multer({
  dest: "uploads/"
});

app.post("/upload", upload.single("file"), handler);`,
    syntaxExplanation:
      "Multer parses multipart form data and exposes uploaded files through req.file or req.files.",
    examples:
      `if (!req.file) {
  return res.status(400).json({
    message: "File required"
  });
}`,
    whenToUse:
      "Use uploads for resumes, profile images, certificates, and other user-provided files.",
    commonMistakes:
      "Do not trust client-provided file names or MIME types without validation.",
    realWorld:
      "Production systems commonly store files in object storage rather than the application server's local disk.",
    practicals: [
      makePractical("Create upload middleware", "Configure Multer.", `const upload = multer({});`, `const upload = multer({
  dest: "uploads/"
});`, [{ type: "contains", value: "uploads" }]),
      makePractical("Single upload", "Accept one file.", `upload.single("");`, `upload.single("file");`, [{ type: "contains", value: "single" }]),
      makePractical("Create upload route", "Create POST /upload.", `app.post("/upload", );`, `app.post(
  "/upload",
  upload.single("file"),
  (req, res) => {
    res.json(req.file);
  }
);`, [{ type: "contains", value: "/upload" }]),
      makePractical("Require file", "Reject missing uploads.", `if (!req.file) {

}`, `if (!req.file) {
  return res.status(400).json({
    message: "File required"
  });
}`, [{ type: "contains", value: "File required" }]),
      makePractical("Limit file size", "Configure a 5 MB limit.", `limits: {}`, `limits: {
  fileSize: 5 * 1024 * 1024
}`, [{ type: "contains", value: "fileSize" }]),
      makePractical("Validate extension", "Allow PDF files only.", `if (!req.file.originalname.endsWith(".pdf")) {

}`, `if (!req.file.originalname.toLowerCase().endsWith(".pdf")) {
  return res.status(400).json({
    message: "Only PDF files are allowed"
  });
}`, [{ type: "contains", value: "Only PDF" }]),
    ],
    quickChecks: [
      "What is multipart/form-data?",
      "What does upload.single do?",
      "Where is an uploaded file available?",
      "Why validate uploaded files?",
    ],
  }),

  makeTopic({
    id: "api-testing",
    title: "API Testing",
    description: "Test Express endpoints systematically.",
    explanation:
      "API testing verifies that endpoints return correct status codes, response data, validation errors, and authentication behavior.",
    why:
      "Tests prevent regressions when backend code changes.",
    how:
      "Tests send HTTP requests to the application and assert the resulting status and response.",
    syntax:
      `const response = await request(app)
  .get("/api/users");

expect(response.status).toBe(200);`,
    syntaxExplanation:
      "A test sends a request and checks the resulting behavior.",
    examples:
      `expect(response.body).toHaveProperty("data");`,
    whenToUse:
      "Write tests for critical API behavior before deploying production changes.",
    commonMistakes:
      "Do not test only the happy path.",
    realWorld:
      "Backend teams use automated API tests in CI pipelines.",
    practicals: [
      makePractical("Test GET endpoint", "Write a GET request test.", `const response = await request(app)
  .get("");`, `const response = await request(app)
  .get("/api/users");`, [{ type: "contains", value: "/api/users" }]),
      makePractical("Assert status", "Assert a 200 response.", `expect(response.status).toBe();`, `expect(response.status).toBe(200);`, [{ type: "contains", value: "200" }]),
      makePractical("Assert body", "Check a response property.", `expect(response.body).toHaveProperty("");`, `expect(response.body).toHaveProperty("data");`, [{ type: "contains", value: '"data"' }]),
      makePractical("Test validation", "Test a missing required field.", `const response = await request(app)
  .post("/api/users")
  .send({});`, `const response = await request(app)
  .post("/api/users")
  .send({});

expect(response.status).toBe(400);`, [{ type: "contains", value: "400" }]),
      makePractical("Test authentication", "Verify protected routes reject anonymous requests.", `const response = await request(app)
  .get("/api/profile");`, `const response = await request(app)
  .get("/api/profile");

expect(response.status).toBe(401);`, [{ type: "contains", value: "401" }]),
      makePractical("Test creation", "Test successful user creation.", `const response = await request(app)
  .post("/api/users")
  .send({});`, `const response = await request(app)
  .post("/api/users")
  .send({
    name: "Rahul",
    email: "rahul@example.com"
  });

expect(response.status).toBe(201);`, [{ type: "contains", value: "201" }]),
    ],
    quickChecks: [
      "Why test APIs?",
      "What should API tests verify?",
      "Why test validation failures?",
      "What is a regression?",
    ],
  }),

  makeTopic({
    id: "performance-scalability",
    title: "Performance & Scalability",
    description: "Design Node.js APIs that can handle increasing traffic.",
    explanation:
      "Performance focuses on how efficiently an application handles requests. Scalability concerns how the system handles increasing workloads.",
    why:
      "Production applications need predictable response times and the ability to handle more users.",
    how:
      "Performance can improve through caching, efficient queries, asynchronous processing, compression, pagination, and horizontal scaling.",
    syntax:
      `const cache = new Map();

if (cache.has(key)) {
  return cache.get(key);
}`,
    syntaxExplanation:
      "Caching avoids repeatedly performing expensive operations.",
    examples:
      `const results = await Promise.all([
  loadUsers(),
  loadProjects()
]);`,
    whenToUse:
      "Apply optimization after measuring actual bottlenecks.",
    commonMistakes:
      "Do not optimize blindly or assume more servers automatically solve inefficient database queries.",
    realWorld:
      "Large APIs combine caching, database optimization, load balancing, queues, and horizontal scaling.",
    practicals: [
      makePractical("Cache a value", "Store a computed value in a Map.", `const cache = new Map();

cache.set("", "");`, `const cache = new Map();

cache.set("users", ["Rahul"]);`, [{ type: "contains", value: "cache.set" }]),
      makePractical("Read cache", "Return cached data when available.", `if (cache.has("users")) {

}`, `if (cache.has("users")) {
  return cache.get("users");
}`, [{ type: "contains", value: "cache.get" }]),
      makePractical("Run concurrent tasks", "Use Promise.all for independent operations.", `const result = await Promise.all([]);`, `const result = await Promise.all([
  loadUsers(),
  loadProjects()
]);`, [{ type: "contains", value: "Promise.all" }]),
      makePractical("Paginate data", "Calculate a database offset.", `const offset = ;`, `const page = Number(req.query.page || 1);
const limit = Number(req.query.limit || 20);
const offset = (page - 1) * limit;`, [{ type: "contains", value: "offset" }]),
      makePractical("Compress responses", "Register compression middleware.", `app.use();`, `app.use(compression());`, [{ type: "contains", value: "compression" }]),
      makePractical("Avoid blocking work", "Move expensive work outside a request handler.", `app.post("/reports", async (req, res) => {

});`, `app.post("/reports", async (req, res) => {
  await queueReportJob(req.body);
  res.status(202).json({
    message: "Report generation queued"
  });
});`, [{ type: "contains", value: "202" }]),
    ],
    quickChecks: [
      "What is scalability?",
      "Why use caching?",
      "Why use Promise.all?",
      "Why paginate large datasets?",
    ],
  }),
];

/* =========================================================
   INDUSTRY / PRACTICAL
========================================================= */

const industryTopics = [
  makeTopic({
    id: "production-api-architecture",
    title: "Production API Architecture",
    description: "Design a maintainable production-grade Node.js API.",
    explanation:
      "Production APIs need clear boundaries between configuration, routes, controllers, services, database access, middleware, and startup logic.",
    why:
      "A structured architecture improves maintainability, testing, reliability, and team collaboration.",
    how:
      "Requests move through middleware and routes into controllers and services, which interact with persistence and external systems.",
    syntax:
      `src/
  config/
  controllers/
  middleware/
  models/
  routes/
  services/
  app.js
  server.js`,
    syntaxExplanation:
      "The application is separated into logical responsibilities.",
    examples:
      `app.use("/api/users", userRoutes);`,
    whenToUse:
      "Use layered architecture for production applications and growing teams.",
    commonMistakes:
      "Avoid mixing application initialization and server startup into one unmaintainable file.",
    realWorld:
      "Professional backend repositories commonly use modular architectures.",
    practicals: [
      makePractical("Create app module", "Export an Express app.", `const app = express();

export default app;`, `const app = express();

export default app;`, [{ type: "contains", value: "export default app" }]),
      makePractical("Create server entry", "Start the imported app.", `import app from "./app.js";`, `import app from "./app.js";

const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log(\`Server running on \${port}\`);
});`, [{ type: "contains", value: "app.listen" }]),
      makePractical("Mount API router", "Mount a versioned API.", `app.use();`, `app.use("/api/v1/users", userRoutes);`, [{ type: "contains", value: "/api/v1" }]),
      makePractical("Add health endpoint", "Create a health endpoint.", `app.get("/health", (req, res) => {

});`, `app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    uptime: process.uptime()
  });
});`, [{ type: "contains", value: "process.uptime" }]),
      makePractical("Centralize configuration", "Create a config object.", `const config = {};`, `const config = {
  port: Number(process.env.PORT || 5000),
  nodeEnv: process.env.NODE_ENV || "development"
};

export default config;`, [{ type: "contains", value: "nodeEnv" }]),
      makePractical("Create graceful shutdown", "Handle SIGTERM.", `process.on("SIGTERM", async () => {

});`, `process.on("SIGTERM", async () => {
  console.log("Shutdown signal received");
  server.close();
});`, [{ type: "contains", value: "SIGTERM" }]),
    ],
    quickChecks: [
      "Why separate app.js and server.js?",
      "What belongs in services?",
      "Why version an API?",
      "What is graceful shutdown?",
    ],
  }),

  makeTopic({
    id: "database-integration",
    title: "Database Integration",
    description: "Connect Node.js APIs to persistent databases.",
    explanation:
      "Backend APIs commonly persist application data in SQL or NoSQL databases.",
    why:
      "Databases provide durable storage for users, products, projects, orders, and other application data.",
    how:
      "The API establishes a connection, defines data models or queries, and performs database operations through services or repositories.",
    syntax:
      `await mongoose.connect(process.env.MONGO_URI);`,
    syntaxExplanation:
      "The application connects to MongoDB using the connection string stored in an environment variable.",
    examples:
      `const users = await User.find().limit(20);`,
    whenToUse:
      "Use database integration whenever application state must survive server restarts.",
    commonMistakes:
      "Do not hard-code database credentials.",
    realWorld:
      "Production Node.js APIs use PostgreSQL, MySQL, MongoDB, and other databases depending on requirements.",
    practicals: [
      makePractical("Connect MongoDB", "Connect using MONGO_URI.", `await mongoose.connect();`, `await mongoose.connect(process.env.MONGO_URI);`, [{ type: "contains", value: "MONGO_URI" }]),
      makePractical("Create model", "Create a simple user schema.", `const userSchema = new mongoose.Schema({});`, `const userSchema = new mongoose.Schema({
  name: String,
  email: String
});`, [{ type: "contains", value: "email" }]),
      makePractical("Find users", "Query users from MongoDB.", `const users = await User.find();`, `const users = await User.find().limit(20);`, [{ type: "contains", value: "limit" }]),
      makePractical("Find by ID", "Find one user by ID.", `const user = await User.findById();`, `const user = await User.findById(req.params.id);`, [{ type: "contains", value: "findById" }]),
      makePractical("Create user", "Create a database record.", `const user = await User.create({});`, `const user = await User.create({
  name: req.body.name,
  email: req.body.email
});`, [{ type: "contains", value: "User.create" }]),
      makePractical("Handle database error", "Catch connection errors.", `try {

} catch (error) {

}`, `try {
  await mongoose.connect(process.env.MONGO_URI);
} catch (error) {
  console.error("Database connection failed");
  process.exit(1);
}`, [{ type: "contains", value: "process.exit" }]),
    ],
    quickChecks: [
      "Why use a database?",
      "Why store database URLs in environment variables?",
      "What does findById do?",
      "Why handle connection errors?",
    ],
  }),

  makeTopic({
    id: "api-documentation",
    title: "API Documentation",
    description: "Document endpoints so developers can understand and consume an API.",
    explanation:
      "API documentation describes endpoints, parameters, request bodies, authentication, responses, and error conditions.",
    why:
      "Good documentation reduces integration time and prevents misunderstandings between frontend and backend teams.",
    how:
      "Documentation can be written manually or generated using standards such as OpenAPI.",
    syntax:
      `GET /api/users

Response:
{
  "data": []
}`,
    syntaxExplanation:
      "Documentation should explain what clients send and what the server returns.",
    examples:
      `POST /api/users

{
  "name": "Rahul",
  "email": "rahul@example.com"
}`,
    whenToUse:
      "Document every public or team-consumed API.",
    commonMistakes:
      "Do not document endpoints differently from their actual implementation.",
    realWorld:
      "Teams commonly publish OpenAPI/Swagger documentation for backend APIs.",
    practicals: [
      makePractical("Document GET endpoint", "Write basic GET endpoint documentation.", `GET /api/users`, `GET /api/users

Returns a list of users.`, [{ type: "contains", value: "/api/users" }]),
      makePractical("Document request body", "Document a user creation body.", `POST /api/users`, `POST /api/users

{
  "name": "Rahul",
  "email": "rahul@example.com"
}`, [{ type: "contains", value: "email" }]),
      makePractical("Document 201", "Document a successful creation response.", `201 Created`, `201 Created

{
  "id": "123",
  "name": "Rahul"
}`, [{ type: "contains", value: "201 Created" }]),
      makePractical("Document 400", "Document validation failure.", `400 Bad Request`, `400 Bad Request

{
  "message": "Email is required"
}`, [{ type: "contains", value: "400 Bad Request" }]),
      makePractical("Document auth", "Document bearer authentication.", `Authorization: Bearer <token>`, `Authorization: Bearer <token>`, [{ type: "contains", value: "Bearer" }]),
      makePractical("Create API summary", "Write a short endpoint summary.", `GET /api/projects`, `GET /api/projects

Returns projects belonging to the authenticated user.`, [{ type: "contains", value: "authenticated" }]),
    ],
    quickChecks: [
      "Why document APIs?",
      "What should endpoint documentation contain?",
      "What is OpenAPI?",
      "Why document error responses?",
    ],
  }),

  makeTopic({
    id: "testing-production-api",
    title: "Testing a Production API",
    description: "Combine unit, integration, and API tests for backend reliability.",
    explanation:
      "Production APIs require tests that verify individual functions and complete HTTP workflows.",
    why:
      "Testing catches regressions before code reaches users.",
    how:
      "Unit tests isolate logic while integration/API tests verify interactions between routes, middleware, services, and databases.",
    syntax:
      `describe("GET /users", () => {
  it("returns users", async () => {
    const response = await request(app).get("/users");

    expect(response.status).toBe(200);
  });
});`,
    syntaxExplanation:
      "A test suite groups related behavior and assertions verify expected outcomes.",
    examples:
      `expect(response.body.data).toHaveLength(2);`,
    whenToUse:
      "Use automated tests for authentication, CRUD, validation, authorization, and critical business workflows.",
    commonMistakes:
      "Avoid tests that depend on production databases or external services.",
    realWorld:
      "CI pipelines run backend tests automatically before deployments.",
    practicals: [
      makePractical("Test health", "Test the health endpoint.", `const response = await request(app)
  .get("/health");`, `const response = await request(app)
  .get("/health");

expect(response.status).toBe(200);`, [{ type: "contains", value: "/health" }]),
      makePractical("Test authentication", "Verify unauthorized access.", `expect(response.status).toBe();`, `expect(response.status).toBe(401);`, [{ type: "contains", value: "401" }]),
      makePractical("Test validation", "Verify invalid user data.", `expect(response.status).toBe();`, `expect(response.status).toBe(400);`, [{ type: "contains", value: "400" }]),
      makePractical("Test creation", "Verify successful creation.", `expect(response.status).toBe();`, `expect(response.status).toBe(201);`, [{ type: "contains", value: "201" }]),
      makePractical("Test deletion", "Verify successful deletion.", `expect(response.status).toBe();`, `expect(response.status).toBe(204);`, [{ type: "contains", value: "204" }]),
      makePractical("Test response property", "Assert a response property.", `expect(response.body).toHaveProperty("");`, `expect(response.body).toHaveProperty("data");`, [{ type: "contains", value: "data" }]),
    ],
    quickChecks: [
      "What is an integration test?",
      "Why test authentication?",
      "Why avoid production databases in automated tests?",
      "What is a regression?",
    ],
  }),

  makeTopic({
    id: "dockerizing-nodejs",
    title: "Dockerizing Node.js Applications",
    description: "Package a Node.js API into a portable container.",
    explanation:
      "Docker packages an application and its runtime dependencies into a container image.",
    why:
      "Containers provide consistent environments across development, testing, and deployment.",
    how:
      "A Dockerfile describes how to install dependencies, copy source code, expose a port, and start the application.",
    syntax:
      `FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

EXPOSE 5000

CMD ["node", "server.js"]`,
    syntaxExplanation:
      "The Dockerfile creates a Node.js environment, installs dependencies, copies the application, and starts it.",
    examples:
      `docker build -t devfolio-api .
docker run -p 5000:5000 devfolio-api`,
    whenToUse:
      "Use containers when you need reproducible deployments or container-based infrastructure.",
    commonMistakes:
      "Do not copy .env secrets into images.",
    realWorld:
      "Node.js services are commonly deployed as Docker containers in cloud infrastructure.",
    practicals: [
      makePractical("Create Dockerfile", "Create a Node.js base image.", `FROM node:22-alpine`, `FROM node:22-alpine`, [{ type: "contains", value: "node:22-alpine" }]),
      makePractical("Set work directory", "Set /app as the working directory.", `WORKDIR`, `WORKDIR /app`, [{ type: "contains", value: "WORKDIR /app" }]),
      makePractical("Install dependencies", "Install dependencies with npm ci.", `RUN npm ci`, `RUN npm ci`, [{ type: "contains", value: "npm ci" }]),
      makePractical("Expose port", "Expose port 5000.", `EXPOSE`, `EXPOSE 5000`, [{ type: "contains", value: "EXPOSE 5000" }]),
      makePractical("Start application", "Start server.js.", `CMD []`, `CMD ["node", "server.js"]`, [{ type: "contains", value: "server.js" }]),
      makePractical("Build image", "Build a Docker image.", `docker build`, `docker build -t devfolio-api .`, [{ type: "contains", value: "devfolio-api" }]),
    ],
    quickChecks: [
      "What is Docker?",
      "What is a Dockerfile?",
      "Why use containers?",
      "Why should secrets not be copied into images?",
    ],
  }),

  makeTopic({
    id: "ci-cd-nodejs",
    title: "CI/CD for Node.js",
    description: "Automate testing and deployment workflows.",
    explanation:
      "CI/CD automates building, testing, and deploying software whenever code changes.",
    why:
      "Automation reduces manual deployment errors and provides faster feedback.",
    how:
      "A pipeline checks out code, installs dependencies, runs tests, builds artifacts, and optionally deploys the application.",
    syntax:
      `npm ci
npm test
npm run build`,
    syntaxExplanation:
      "These commands represent common stages of a Node.js CI pipeline.",
    examples:
      `- run: npm ci
- run: npm test`,
    whenToUse:
      "Use CI/CD for team projects and production deployments.",
    commonMistakes:
      "Do not deploy code before automated tests pass.",
    realWorld:
      "GitHub Actions, GitLab CI, Jenkins, and cloud providers can automate Node.js deployment.",
    practicals: [
      makePractical("Install dependencies", "Add npm ci to a pipeline.", `- run:`, `- run: npm ci`, [{ type: "contains", value: "npm ci" }]),
      makePractical("Run tests", "Run the test suite.", `- run:`, `- run: npm test`, [{ type: "contains", value: "npm test" }]),
      makePractical("Run lint", "Run a lint command.", `- run:`, `- run: npm run lint`, [{ type: "contains", value: "npm run lint" }]),
      makePractical("Build application", "Add a production build step.", `- run:`, `- run: npm run build`, [{ type: "contains", value: "npm run build" }]),
      makePractical("Create deployment stage", "Add a deployment step.", `- name: Deploy`, `- name: Deploy
  run: npm run deploy`, [{ type: "contains", value: "Deploy" }]),
      makePractical("Protect deployment", "Deploy only after tests succeed.", `needs: []`, `needs:
  - test`, [{ type: "contains", value: "needs" }]),
    ],
    quickChecks: [
      "What is CI?",
      "What is CD?",
      "Why run tests before deployment?",
      "Name one CI/CD platform.",
    ],
  }),

  makeTopic({
    id: "production-monitoring",
    title: "Production Monitoring",
    description: "Monitor the health, performance, and reliability of Node.js services.",
    explanation:
      "Monitoring provides visibility into application health, errors, traffic, resource usage, and performance.",
    why:
      "A production system needs to detect failures before they significantly affect users.",
    how:
      "Applications expose health checks, metrics, logs, and alerts that infrastructure can monitor.",
    syntax:
      `app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    uptime: process.uptime()
  });
});`,
    syntaxExplanation:
      "A health endpoint provides a simple signal that the service is running.",
    examples:
      `process.memoryUsage();
process.uptime();`,
    whenToUse:
      "Use monitoring for every production service.",
    commonMistakes:
      "Do not rely only on console.log for production observability.",
    realWorld:
      "Production teams combine logs, metrics, traces, health checks, and alerts.",
    practicals: [
      makePractical("Health endpoint", "Create a health check.", `app.get("/health", (req, res) => {

});`, `app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});`, [{ type: "contains", value: "status" }]),
      makePractical("Report uptime", "Return process uptime.", `res.json({ uptime: });`, `res.json({
  uptime: process.uptime()
});`, [{ type: "contains", value: "process.uptime" }]),
      makePractical("Report memory", "Return memory usage.", `res.json({ memory: });`, `res.json({
  memory: process.memoryUsage()
});`, [{ type: "contains", value: "memoryUsage" }]),
      makePractical("Log failures", "Log an application error.", `console.error();`, `console.error({
  event: "api.error",
  message: error.message
});`, [{ type: "contains", value: "api.error" }]),
      makePractical("Track response time", "Measure request duration.", `const start = Date.now();`, `const start = Date.now();

res.on("finish", () => {
  console.log({
    duration: Date.now() - start
  });
});`, [{ type: "contains", value: "duration" }]),
      makePractical("Create readiness response", "Create a readiness endpoint.", `app.get("/ready", (req, res) => {

});`, `app.get("/ready", (req, res) => {
  res.json({
    ready: true
  });
});`, [{ type: "contains", value: "ready" }]),
    ],
    quickChecks: [
      "Why monitor production services?",
      "What does process.uptime provide?",
      "What is a health endpoint?",
      "Why monitor response time?",
    ],
  }),

  makeTopic({
    id: "build-deploy-rest-api",
    title: "Build & Deploy a Full REST API",
    description: "Combine Node.js and Express skills into a production-style API.",
    explanation:
      "A complete REST API combines routing, controllers, services, validation, database access, authentication, error handling, testing, and deployment.",
    why:
      "A project that combines individual skills demonstrates practical backend development ability.",
    how:
      "The API receives requests, validates input, authenticates users, performs business logic, accesses a database, and returns structured responses.",
    syntax:
      `POST /api/auth/register
POST /api/auth/login
GET  /api/users/me
GET  /api/projects
POST /api/projects`,
    syntaxExplanation:
      "The project is organized around resources and authentication flows.",
    examples:
      `app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);`,
    whenToUse:
      "Use this project structure as a portfolio-quality backend project.",
    commonMistakes:
      "Do not skip validation, authentication, testing, or environment configuration just because the API is a student project.",
    realWorld:
      "This architecture resembles the backend foundation of many SaaS and web applications.",
    practicals: [
      makePractical(
        "Create project server",
        "Create the Express application and start it.",
        `import express from "express";

const app = express();`,
        `import express from "express";

const app = express();

app.use(express.json());

const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log(\`API running on \${port}\`);
});`,
        [{ type: "contains", value: "express.json" }]
      ),
      makePractical(
        "Create authentication routes",
        "Create register and login endpoints.",
        `app.post("/api/auth/register", (req, res) => {

});

app.post("/api/auth/login", (req, res) => {

});`,
        `app.post("/api/auth/register", (req, res) => {
  res.status(201).json({
    message: "User registered"
  });
});

app.post("/api/auth/login", (req, res) => {
  res.json({
    message: "Login successful"
  });
});`,
        [{ type: "contains", value: "/api/auth/login" }]
      ),
      makePractical(
        "Create protected route",
        "Create a protected profile endpoint.",
        `app.get("/api/users/me", requireAuth, (req, res) => {

});`,
        `app.get("/api/users/me", requireAuth, (req, res) => {
  res.json({
    user: req.user
  });
});`,
        [{ type: "contains", value: "requireAuth" }]
      ),
      makePractical(
        "Create project CRUD",
        "Create endpoints for listing and creating projects.",
        `app.get("/api/projects", (req, res) => {

});`,
        `app.get("/api/projects", (req, res) => {
  res.json([]);
});

app.post("/api/projects", (req, res) => {
  res.status(201).json(req.body);
});`,
        [{ type: "contains", value: "/api/projects" }]
      ),
      makePractical(
        "Add centralized errors",
        "Create production-safe error middleware.",
        `(err, req, res, next) => {

}`,
        `(err, req, res, next) => {
  console.error(err);

  res.status(err.statusCode || 500).json({
    message:
      err.statusCode
        ? err.message
        : "Internal server error"
  });
}`,
        [{ type: "contains", value: "Internal server error" }]
      ),
      makePractical(
        "Create production checklist",
        "Create a configuration object representing deployment requirements.",
        `const productionConfig = {};`,
        `const productionConfig = {
  environment: process.env.NODE_ENV || "production",
  port: Number(process.env.PORT || 5000),
  databaseUrl: process.env.MONGO_URI,
  jwtSecret: process.env.JWT_SECRET
};

console.log({
  environment: productionConfig.environment,
  port: productionConfig.port
});`,
        [{ type: "contains", value: "databaseUrl" }]
      ),
    ],
    quickChecks: [
      "What components make up a production API?",
      "Why is authentication required?",
      "Why validate API input?",
      "Why use centralized error handling?",
      "Why use environment variables during deployment?",
    ],
  }),
];

/* =========================================================
   CURRICULUM
========================================================= */

const nodeExpress = {
  id: "node-express",
  name: "Node.js & Express",
  title: "Node.js & Express",
  description:
    "Build backend applications and REST APIs using Node.js, Express, authentication, testing, security, and deployment practices.",

  levels: [
    {
      id: "basic",
      name: "Basic",
      description:
        "Build a strong foundation in Node.js runtime concepts, modules, npm, files, paths, and events.",
      topics: basicTopics,
    },

    {
      id: "core",
      name: "Core",
      description:
        "Learn HTTP servers, Express fundamentals, routing, requests, middleware, and error handling.",
      topics: coreTopics,
    },

    {
      id: "intermediate",
      name: "Intermediate",
      description:
        "Build real REST APIs with validation, asynchronous programming, configuration, errors, and logging.",
      topics: intermediateTopics,
    },

    {
      id: "advanced",
      name: "Advanced",
      description:
        "Implement authentication, authorization, API security, uploads, testing, rate limiting, and scalability.",
      topics: advancedTopics,
    },

    {
      id: "industry-practical",
      name: "Industry / Practical",
      description:
        "Apply Node.js and Express knowledge to production architecture, databases, testing, containers, CI/CD, monitoring, and deployment.",
      topics: industryTopics,
    },
  ],
};

export default nodeExpress;