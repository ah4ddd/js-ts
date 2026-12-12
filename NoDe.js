// Lesson 25 - Node JS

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
// A module is a reusable piece of code that provides functionality
// you can import into your application.
// The node: prefix explicitly identifies a Node.js built-in module.
import os from "node:os";
// You can also import specific functions
import { readFile, writeFile } from "node:fs/promises";
// This imports an external package installed through npm.
import axios from "axios";
import { appendFile } from "node:fs/promises";

// The filesystem (fs)
// What is the filesystem?
// Your computer stores information in files and directories.

// JavaScript running in a browser doesn't have unrestricted access
//  to your computer's filesystem.
// But Node.js does provide filesystem APIs.

// This tells Node.js to decode the file contents
// into a readable JavaScript string.
const data = await readFile("notes.txt", "utf8");

console.log(data);

const content = "Learning Node.js is fun!";
// After running the program, Node.js creates output.txt if it doesn't exist.
// If it already exists, writeFile() normally replaces its contents.
await writeFile("output.txt", content, "utf-8");

console.log("File created successfully!")

// Writing JSON to a file
const user = {
    id: 1,
    name: "Ahad",
    role: "developer"
};

// Because JSON is a text-based data format. We're converting the
// JavaScript object into JSON text before writing it.
const jsonData = JSON.stringify(user, null, 2);
await writeFile("user.json", jsonData, "utf8");

console.log("User saved!");

// Appending data to files
await appendFile(
    "app.log",
    "New user logged in.\n",
    "utf8"
);

console.log("Log updated!")

// Reading JSON files
const jsonReadData = await readFile("user.json", "utf8");
const readUser = JSON.parse(jsonReadData);

console.log(readUser.name);
console.log(readUser.role);

// Creating and reading directories
import { mkdir, readdir } from "node:fs/promises";
// The recursive: true option also allows Node.js to
// create missing parent directories.
await mkdir("testing", { recursive: true });
const files = await readdir(".");

console.log(files);

// The path module

// This is a relative path.
// Relative paths are interpreted relative to process's current working
// directory, not automatically relative to JavaScript file containing the code.

// This distinction matters when your application is launched
// from a different directory.
// Node.js provides the path module to work with paths
// safely across operating systems.
const filePath = path.join("testing", "user.json");
console.log(filePath);

// An absolute path specifies the complete location.
// A relative path is interpreted in relation to another directory.
const absoluteFilePath = path.resolve(".");
console.log(absoluteFilePath);

// Terminal interaction with readline
// readline is a built-in Node.js module that provides an interface
// for reading input from a readable stream, commonly the terminal.
import { createInterface } from "node:readline/promises";
// These represent the standard input and standard output
// streams of the running process.
import { stdin, stdout } from "node:process";
// This creates the readline interface.
// We're telling it:
// - Read input from stdin.
// - Display prompts through stdout.
const rl = createInterface({
    input: stdin,
    output: stdout
});
// displays prompt and returns a Promise that fulfills with the user's response.
const name = await rl.question("What is your name? ");

console.log(`Hello, ${name}`);

rl.close();

// Accepting numerical input
const rln = createInterface({
    input: stdin,
    output: stdout
});

const f = await rln.question("Enter first number: ");
const s = await rln.question("Enter second number :");
// Because readline returns strings.
const result = Number(f) + Number(s);
console.log("Result:", result);

rln.close();

// Asking multiple questions
const rlmq = createInterface({
    input: stdin,
    output: stdout
});

try {
    const name = await rlmq.question("Name: ");
    const age = await rlmq.question("Age: ");
    const profession = await rlmq.question("Profession: ");

    console.log("--- User Profile ---");
    console.log("Name:", name);
    console.log("Age:", age);
    console.log("Profession:", profession);
} finally {
    rlmq.close();
}

// Process arguments and environment variables
// Arguments you provide start at index 2
console.log(process.argv);

const film = process.argv[2];
const rating = process.argv[3];

console.log(`Film: ${film}`);
console.log(`Rating: ${rating}`);

console.log("Port:", process.env.PORT);

// A few more built-in modules

// The os module
// The os module provides operating-system information.

console.log("Platform:", os.platform());
console.log("Architecture:", os.arch());
console.log("CPU cores:", os.cpus().length);
console.log("Free memory:", os.freemem());
console.log("Total memory:", os.totalmem());
console.log("Home directory:", os.homedir());

// The http module
// Node.js built-in http module that allows you to create HTTP servers.
// A client that sends HTTP requests using fetch().
// A server that receives HTTP requests using its HTTP APIs.
import { createServer } from "node:http";

const server = createServer((req, res) => {
    res.writeHead(200, {
        "Content-Type": "text/plain"
    });

    res.end("Hello from my Node.js server!");
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});

// Buffers and how Node handles data
// Node.js provides a Buffer class for working with sequences of bytes.
// For ordinary text files, using "utf8" is convenient.
// For binary data, you generally work with the Buffer directly.
const buffer = Buffer.from("Hello");

console.log(buffer);
console.log(buffer.toString());

// Node.js module systems
// CommonJS versus ES modules
// Currently using ES

/*
Lesson 25 — Reference sheet

Concept	Remember
Runtime	Environment that executes code and provides APIs
Node.js	JavaScript runtime outside the browser
V8	JavaScript engine
libuv	Event loop and asynchronous I/O infrastructure
process	Information and control for current process
process.cwd()	Current working directory
process.argv	Command-line arguments
process.env	Environment variables
fs	Filesystem module
readFile()	Read a file
writeFile()	Create or overwrite a file
appendFile()	Append to a file
mkdir()	Create a directory
readdir()	Read directory contents
path	Work with file paths
readline	Accept terminal input
stdin	Standard input
stdout	Standard output
stderr	Standard error
Buffer	Work with binary data
http	Create HTTP servers
os	Access operating system information
*/
