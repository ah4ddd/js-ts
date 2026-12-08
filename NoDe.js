import os, { platform } from 'node:os'

console.log('Os Platform:', os.platform());
console.log('CPU Cores:', os.cpus().length);
console.log('Free RAM (GB):', (os.freemem() / 1024 / 1024 / 1024).toFixed(2));

import fs from 'node:fs/promises'

async function fileOperations() {
    try {
        await fs.writeFile('secret.txt', 'Node is just C++');
        console.log('File Written.');

        await fs.appendFile('secret.txt', '\nAnd libuv does the heavy lifting');

        const content = await fs.readFile('secret.txt', 'utf-8');
        console.log('File Contents:\n', content);
    } catch (err) {
        console.log('Disk error:', err.message);
    }
}

fileOperations();

import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

async function askUser() {
    // Create an interface listening to keyboard input and terminal output
    const rl = readline.createInterface({ input, output });

    try {
        const name = await rl.question('Who are you? ');
        const age = await rl.question('How old are you? ');

        console.log(`\nAccess granted, ${name}. Age ${age} logged.`);

        // Check command line arguments passed when running the file
        console.log('CLI Args:', process.argv);
    } finally {
        // CRITICAL: If you don't close readline, Node stays open forever waiting for typing
        rl.close();
    }
}

askUser();

// V8 executes JavaScript. Node.js provides the surrounding runtime environment.

// V8 executes JavaScript.
// Node.js provides the runtime APIs.
// libuv provides important asynchronous infrastructure.
// The operating system performs the underlying system operations.
