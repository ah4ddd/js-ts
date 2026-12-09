// V8 executes JavaScript. Node.js provides the surrounding runtime environment.

// V8 executes JavaScript.
// Node.js provides the runtime APIs.
// libuv provides important asynchronous infrastructure.
// The operating system performs the underlying system operations.

// Node.js global objects
// globalThis is the standard JavaScript reference to the global object.
console.log(globalThis.setTimeout);
console.log(globalThis.fetch);

// process
// This one is particularly important in Node.js.
// process is a global object that provides information about and
// control over the currently running Node.js process.
console.log("Node version:", process.version);
console.log("Platform:", process.platform);
console.log("Architecture:", process.arch);
console.log("Working directory:", process.cwd());

// __dirname and __filename (Paths)
import { fileURLToPath } from "node:url";
import path from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log(__filename);
console.log(__dirname);

// Node.js built-in modules
