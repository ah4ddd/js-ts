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
