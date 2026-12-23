// Lesson 26 — npm & Package Management
// Node.js executes JavaScript.
// npm manages packages and project-related tasks.

// A package is a reusable piece of software distributed in
// a form that other projects can install.
// - express — web framework.
// - axios — HTTP client.
// - pg — PostgreSQL client.
// - bcrypt — password hashing.
// - dotenv — loads environment variables from .env files.
// - typescript — TypeScript compiler and tooling

// npm communicates with the registry, downloads the requested package
// and its dependencies, and installs them into your project.
// You then import the package into your JavaScript code.
import express from "express";
const app = express();

// Remember: npm isn't Node.js itself. You can install packages with npm,
// but Node.js is what executes your JavaScript application.

// What is a dependency?
// This is one of the most important concepts in package management.
// A dependency is software that your project relies on to function.
// Suppose you're building a backend application.
// Your application uses Express to create an API.

// Project depends on Express because the application needs Express to run.
// If Express isn't installed, Node.js cannot resolve that import.
import express from "express";

const application = express();

application.get("/", (req, res) => {
    res.send("Hello!");
});

application.listen(3000);

// Direct vs transitive dependencies
// There are two important categories.

// Direct dependency: A package that your project explicitly depends on.

// Transitive dependency: A package that one of your dependencies needs.

// Express might need other packages to work. Those packages are
// its dependencies, and npm resolves and installs them too.
// You generally don't need to manually install every transitive dependency.
// npm handles that dependency tree.

// Why does this matter?
// Because one package can depend on dozens of other packages,
// and those packages can depend on even more packages.
// Your project might directly depend on 10 packages but end up
// with hundreds of installed packages. That's normal.

// Dependencies vs devDependencies

// dependencies -> These are packages required by your application at runtime.
// npm install express or npm i express
// npm adds the package to dependencies in your package.json.

// devDependencies -> These are packages needed for development workflows.
// npm install nodemon --save-dev or npm i nodemon -D
// Both commands install Nodemon as a development dependency.

// One subtlety: classification depends on how a package is used.
// For example, TypeScript is generally a devDependency when
// you're compiling TypeScript into JavaScript before deployment.

// But if your production system actually executes TypeScript
// through a runtime tool, its classification can differ.

// What happens when you install a package?
// Now let's get to the command you've probably used dozens of times:
// npm install express

// What actually happens?
/* Several things.
1. npm identifies your current project.
2. It contacts the configured npm Registry.
3. It resolves a compatible version of Express.
4. It checks which other packages Express needs.
5. It resolves those dependencies.
6. It downloads the required package files.
7. It installs them into node_modules.
8. It updates package.json.
9. It updates package-lock.json.

Three important things were created or changed:
- node_modules/
- package.json
- package-lock.json */

// What the hell is node_modules?
// node_modules is where npm installs your project's packages.
// When you write: import express from "express";
// Node.js uses its module-resolution system to
// locate the installed Express package.
// One normal location it checks is your project's node_modules.

// Why does it contain so many folders?
// Because dependencies have their own dependencies.
// You install Express.
// Express needs other packages.
// Those packages might need more packages.
// npm installs the required dependency tree.
// That's why even a tiny application can have a surprisingly
// large node_modules folder.

/*
Should you manually edit node_modules?
Generally, no.
Don't manually modify package files inside it.
Why?
Because npm manages that directory.
If you change a file inside node_modules, the modification
may disappear the next time the package is reinstalled.
Treat it as generated installation output, not as your application's source code.

Should you upload node_modules to GitHub?
No. Almost never.
This is where .gitignore comes in.

There are several reasons:
- It can contain thousands of files.
- It can make your repository unnecessarily large.
- It can contain platform-specific installation artifacts.
- It can be recreated from the dependency manifests.
Instead, create a .gitignore file:
node_modules/
.env
.env.*
!.env.example
dist/
coverage/

Important: .gitignore does not remove files already tracked by Git.
If node_modules was already committed,
you need to remove it from Git's index separately.
*/

// Then how does another developer get the packages?
// This is where package.json and package-lock.json become essential.
// They clone your repository and run: npm install
// npm reconstructs the required dependency installation.
// They don't need your original node_modules directory.
// This is the fundamental idea:
// Commit the instructions and dependency information,
// not the installed dependency directory.

// package-lock.json — the most important mystery
// When you install packages, npm generates or updates: package-lock.json

// It is called a lockfile because it records the resolved dependency
// tree and exact package versions used for that installation.

/* The problem without a lockfile
Imagine you install Express today.

Your package.json contains:
{
  "dependencies": {
    "express": "^5.1.0"
  }
}


Notice the caret ^.

It does not necessarily mean exactly version 5.1.0.

It allows npm to resolve a compatible newer version under the
semver rules we'll discuss shortly.

Suppose today npm installs:
express 5.1.0


But a month later, another developer clones your project and installs dependencies.

A newer compatible version might now be available:
express 5.2.0


That means two developers could install different versions while using the same package.json.

Different package versions can behave differently.

That creates problems:
- One developer encounters a bug the other cannot reproduce.
- Tests pass on one machine but fail on another.
- A production deployment behaves differently from development.
- A package update introduces an unexpected regression.
We need a more precise record.

Enter package-lock.json
The lockfile records the exact resolved versions of packages
and the dependency tree npm installed.

The integrity field is particularly interesting.
It helps npm verify that downloaded package content matches the expected integrity value.

Should package-lock.json be committed to GitHub?
Yes. Absolutely.

For an application, commit both:
- package.json
- package-lock.json
And ignore:

- node_modules/

This gives other developers a reproducible dependency installation.
*/

// package.json vs package-lock.json
// package.json -> Dependency declaration
// Describes what your project needs and the acceptable version ranges.

// package-lock.json -> Resolved dependency record
// Records the exact versions npm resolved, including transitive dependencies.

// Semantic Versioning — understanding package versions
// 1.2.3 -> This convention is called Semantic Versioning, usually SemVer
// MAJOR.MINOR.PATCH

// PATCH — third number -> 4.7.2 → 4.7.3
// A patch release typically contains backward-compatible bug fixes.
// The developer fixes a bug without intentionally changing
// the existing public API in a breaking way.

// MINOR — second number -> 4.7.2 → 4.8.0
// A minor release typically introduces new functionality
// while maintaining backward compatibility.
// For example, a library adds a new method without breaking existing methods.

// MAJOR — first number -> 4.7.2 → 5.0.0
// A major release indicates potentially breaking changes.
// Maybe a function's arguments change.
// Maybe an old API is removed.
// Maybe configuration must be rewritten.
// Your existing application might need code changes to work with
// the new major version.
// Important: SemVer communicates the package author's compatibility
// expectations. It is not a mathematical guarantee that
// a release contains no bugs or breaking behavior.

// What do ^ and ~ actually mean?

// What does ^ mean? -> ^5.1.0
// It generally allows compatible updates without changing
// the leftmost non-zero version component.
// The caret allows minor and patch updates within major version 5.

// Now consider the tilde: ~5.1.0
// This generally allows patch updates within the same minor version.
// caret behavior has special rules for 0.x versions because
// zero-major releases are treated as unstable under SemVer conventions.

// Installing, removing and updating packages
// Install a dependency -> npm install express
// Shorthand: npm i express

// Install a development dependency-> npm install nodemon --save-dev
// Shorthand: npm i nodemon -D
// Adds Nodemon to devDependencies.

// Install a specific version -> npm install express@5.1.0
// You explicitly request version 5.1.0.

// Remove a package -> npm uninstall express
// This removes the package from the project's dependencies
// and updates the relevant installation records.
// Shorthand: npm un express

// Update packages -> npm update
// Updates installed packages within the version ranges declared
// in package.json, subject to npm's dependency-resolution rules.
// For example, if you have: "express": "^5.1.0"
// npm can update to a compatible version within the range.
// It won't automatically change your declared dependency
// range to a new major version.

// Update a specific package -> npm update express
// Check outdated packages -> npm outdated
// This command is useful.
// It shows information such as:
// - Current installed version.
// - Version requested by your package manifest.
// - Latest available version.

// View installed packages -> npm list
// This displays the dependency tree.

// View available information about a package -> npm view express
// You can inspect specific metadata too: npm view express version
// Or: npm view express versions
// These commands help you investigate packages before installing them.

/* npm scripts — making your own project commands
This is one of npm's most useful features.

Remember this part of package.json?
{
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  }
}

You can define your own commands.

Suppose your project looks like this:
my-backend/
│
├── app.js
├── package.json
└── node_modules/

You currently start your application using:
node app.js

Instead, you can define a script:
{
  "scripts": {
    "start": "node app.js"
  }
}

Now run: npm run start
Your application starts.

There is a small convenience here.

The start and test scripts have special shorthand:
npm start
npm test

Most custom scripts use:
npm run <script-name> */

// Local vs global package installation
// You may encounter these two commands: npm install typescript
// And: npm install -g typescript
// What's the difference?

// Local installation -> npm install typescript
// Installs TypeScript into the current project.
/* Usually:
project/
├── node_modules/
│   └── typescript/
├── package.json
└── package-lock.json */
// This is the normal choice for project dependencies and development tools.

// Global installation -> npm install -g typescript
// Installs the package globally so its command-line executable
// can be available across projects.
// Global packages are useful for certain command-line tools,
// but they can create version inconsistencies.
/* For example:
- Project A expects TypeScript version 5.
- Project B expects TypeScript version 6.
- Your global installation has only one active version.
Local installations let each project control its own tool version.*/
// Practical rule: Prefer local installation for project tooling.
// Use global installation when a tool is genuinely
// intended to be available system-wide.
// can inspect globally installed packages with: npm list -g --depth=0

/*
How npm finds executable commands
There's another useful detail behind commands such as:
npm run dev

When npm installs a package that provides command-line executables,
it can place links to those executables in: node_modules/.bin/

For example, a local installation of Nodemon may provide:
node_modules/.bin/nodemon

When you execute an npm script, npm adds the local
node_modules/.bin directory to the script's PATH.

That's why this works:
{
  "scripts": {
    "dev": "nodemon app.js"
  }
}

You don't need to write: ./node_modules/.bin/nodemon app.js

npm handles the local executable lookup for scripts.
This is one reason local development tools work without global installation.
*/

/*How to manage dependencies in a real project
Now let's combine everything.

Imagine you're building a backend project called:
finance-api/


Your application needs:
- Express for HTTP routing.
- pg for PostgreSQL.
- dotenv for environment configuration.
- Nodemon for development.
- ESLint for code quality.
You create your project:
mkdir finance-api
cd finance-api
npm init -y


Configure the project for ES modules:
npm pkg set type=module


Install runtime dependencies:
npm install express pg dotenv


Install development dependencies:
npm install --save-dev nodemon eslint


Add scripts:
npm pkg set scripts.start="node app.js"
npm pkg set scripts.dev="nodemon app.js"


Your package.json will contain something conceptually similar to:
{
  "name": "finance-api",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node app.js",
    "dev": "nodemon app.js"
  },
  "dependencies": {
    "dotenv": "^16.0.0",
    "express": "^5.0.0",
    "pg": "^8.0.0"
  },
  "devDependencies": {
    "eslint": "^9.0.0",
    "nodemon": "^3.0.0"
  }
}


These versions are illustrative. Your actual installed versions will depend on what npm resolves at the time.

Your project might now look like:
finance-api/
│
├── node_modules/
│
├── src/
│   └── app.js
│
├── .env
├── .gitignore
├── package.json
└── package-lock.json


A .gitignore:
node_modules/
.env
dist/
coverage/


Your workflow:
npm run dev


Develop your application.

When you're ready to run it normally:
npm start


When you want to inspect dependencies:
npm list --depth=0


When you want to see outdated packages:
npm outdated


When you want to install a clean copy of the project after cloning it:
npm ci


That's a realistic basic dependency-management workflow. */


/*
What happens when someone clones your project?
This is worth understanding as a complete sequence.

Imagine you've pushed your project to GitHub.

Your repository contains:
finance-api/
│
├── src/
├── .gitignore
├── package.json
└── package-lock.json


It does not contain node_modules.

Another developer clones it:
git clone <repository-url>


Enters the project:
cd finance-api


Installs dependencies:
npm ci


npm reads the manifests and reconstructs the dependency installation.

Now the developer can run:
npm run dev


This is how Node.js projects become portable across developers' machines.

One important caveat: they still need compatible versions of Node.js and npm, any required environment variables, and access to required external services such as a database.

Package management doesn't magically configure the entire deployment environment.
*/

/*
A few concepts worth knowing before you work professionally
These aren't all equally important for your immediate learning, but they will help you understand real projects.
A. Peer dependencies
Sometimes a package expects another package to be provided by the project using it.

For example, a React component library might expect the host application to provide React.

That relationship can be declared using peerDependencies.

A simplified example:
{
  "peerDependencies": {
    "react": "^18.0.0 || ^19.0.0"
  }
}


This tells consumers that their project must provide a compatible React version.

A peer dependency is not quite the same as an ordinary dependency: it expresses compatibility with a package supplied by the consuming project.
B. Optional dependencies
Some packages can declare optional dependencies.

They may improve functionality but aren't strictly required for the main package to operate.

These are listed under:
{
  "optionalDependencies": {
    "some-package": "^1.0.0"
  }
}


npm may continue installation even if an optional dependency cannot be installed.
C. npm audit
Third-party packages can have security vulnerabilities.

Run:
npm audit


npm checks your dependency tree against known vulnerability information.

You can also run:
npm audit fix


This attempts to apply compatible updates that address reported vulnerabilities.

But don't blindly run:
npm audit fix --force


The --force option can allow changes outside your declared version ranges, including potentially breaking updates.

Review the proposed changes and test the application.
D. npx and npm exec
You may encounter:
npx some-tool


Modern npm also provides:
npm exec -- some-tool


These allow you to execute package-provided commands without necessarily installing a global executable.

For example:
npx create-vite@latest


This runs the specified package's CLI tool.

Don't confuse npx with a package manager that replaces npm. It is a command execution tool associated with npm.
E. npm config
npm has configuration settings.

You can inspect the registry:
npm config get registry


The default public registry is:
https://registry.npmjs.org/


You can also inspect other configuration values:
npm config list


This becomes relevant when working with private registries, corporate environments, proxies, and authentication.
F. Package security
A package is third-party code.

Installing it means you're bringing external code into your project.

Before installing random packages:
- Check whether the package is maintained.
- Check its documentation.
- Check its download and usage history.
- Check for suspicious or unnecessary dependencies.
- Review its permissions and behavior where relevant.
- Be careful with install scripts and packages from unknown publishers.
Don't install a package just because a tutorial tells you to.

A mature developer understands what they're adding to their dependency tree.
18. The package-management mental model
Let's connect all these concepts.
Your Node.js project
package.json

Declares project metadata, scripts, and dependency requirements.

package-lock.json

Records the exact dependency resolution and package tree.

node_modules/

Contains the installed package files.

.gitignore

Prevents generated or sensitive files from being committed.

npm scripts

Provide consistent commands for running, testing, building, and maintaining the project.


And the commands:
What you want	Command
Initialize a project	npm init -y
Install a package	npm install express
Install dev dependency	npm install -D nodemon
Install exact version	npm install express@5.1.0
Remove package	npm uninstall express
Update dependencies	npm update
Check outdated packages	npm outdated
List installed packages	npm list --depth=0
Clean installation	npm ci
Run script	npm run dev
Inspect package information	npm view express
Security audit	npm audit
Execute package command	npx <package>
*/
