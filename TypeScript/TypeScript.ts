// LESSON 27 — TypeScript Fundamentals

// How can we make JavaScript code more predictable, easier to maintain,
// and less vulnerable to common programming mistakes? JavaScript → TypeScript

const username: string = "Ahad";
let age: number = 21;

console.log(`Hello, ${username}!`);
console.log(`You are ${age} years old.`);

// JavaScript doesn't stop you from passing a string
// where your function logically expects a number.

/* This is one of the problems TypeScript helps solve.
TypeScript adds a type system to JavaScript.
You can tell the language:
- This variable should contain a number.
- This function should receive two numbers.
- This function should return a number.
- This object must have a name and an email.
- This array should contain strings.
Then TypeScript checks whether your code respects those rules.*/

function calculateTotal(price: number, quantity: number): number {
    return price * quantity;
}

console.log(calculateTotal(100, 5));

// TypeScript = JavaScript + static type checking + additional language features.
// One important distinction: TypeScript is not a replacement runtime for
// JavaScript. It is a programming language that builds on
// JavaScript and is generally compiled into JavaScript.
// But don't misunderstand this.
// TypeScript does not eliminate bugs.
// It cannot guarantee that your business logic is correct,
// that your API is available, or that your database contains valid data.
// It catches a particular category of mistakes: type-related mistakes.

// JavaScript vs TypeScript: Dynamic vs Static typing
// JavaScript is dynamically typed.
// TypeScript uses static type checking.
// TypeScript checks this during development and compilation,
// rather than waiting for the JavaScript application to execute.

/* A subtle but important point
TypeScript's type system does not normally exist in the generated JavaScript.

For example: let age: number = 22;

Compiles to something equivalent to: let age = 22;

The : number annotation disappears.

This means TypeScript's type checks are not automatically running inside your production application.

We'll explore this distinction more when we get to compilation and runtime validation.*/

/*TypeScript is compiled into JavaScript
Now let's understand the actual architecture.

You write TypeScript:
const username: string = "Ahad";
console.log(username);

The TypeScript compiler checks your code and transforms it into JavaScript.

Conceptually:
Your source code
app.ts
TypeScript
>
TypeScript compiler
tsc
Type checking + JavaScript output
>
Generated JavaScript
app.js
JavaScript
>
JavaScript runtime
Node.js
V8 executes the JavaScript

Node.js executes JavaScript using V8.
TypeScript doesn't replace that.

Your TypeScript code is generally transformed into JavaScript first
and Node.js executes the resulting JavaScript.

There are tools that can execute or transform TypeScript more directly
during development, but the underlying distinction remains important.

What is tsc?
tsc stands for TypeScript Compiler.

It's the official compiler provided by the TypeScript package.
We'll install and use it shortly.
*/

/*Type inference — TypeScript can figure out types automatically
Here's where TypeScript becomes interesting.
You don't always have to specify types manually.

Consider:
let age = 22;

What type do you think TypeScript assigns to age?
It infers:
let age: number = 22;

You didn't explicitly write : number.

TypeScript examined the initial value and inferred the type.
This is called type inference.

Another example:
let username = "Ahad";
let isStudent = true;
let balance = 15000;

Both are valid.
When should you use inference?
Use inference when TypeScript can clearly determine the intended type.

Use explicit annotations when they improve clarity or
define an important contract.

For example:
let age: number = 22;
This is valid, but often redundant because TypeScript already knows 22 is a number.

Compare:
const users: string[] = [];
Here, the annotation is useful because an empty array alone might not communicate the intended element type clearly enough for the design you want.

Don't confuse TypeScript with a language where you must annotate every single variable.*/

// Basic types
let user: string = "Sia";
let message: string = "Hello, TypeScript!";

let price: number = 199.99;
let temperature: number = -5;

let isLoggedIn: boolean = true;
let isAdmin: boolean = false;

let result: undefined = undefined;
let emptyValue: null = null;

// any essentially disables normal type checking for that value.
let value: any = 100;
value = "Hello";
value = true;

// You can assign different types to it
// But you cannot freely use it as if TypeScript knows its type.
let greet: unknown = "Hello";
value = 100;

// Arrays in TypeScript
// In TypeScript, you can describe what kind of values an array should contain.

// Syntax 1: Type followed by square brackets
let scores: number[] = [90, 85, 75];
scores.push(95);

// Syntax 2: Generic array notation
let names: Array<string> = ["Ahad", "John", "David"];
console.log(names);

// Arrays of objects
// Now TypeScript knows that each element must follow the Product structure.
type Product = {
    name: string;
    price: number;
};

const products: Product[] = [
    {
        name: "Laptop",
        price: 60000
    },
    {
        name: "Mouse",
        price: 1500
    }
];

// Object types — where TypeScript gets seriously useful
const user1: {
    name: string;
    age: number;
    // optional
    phone?: string;
} = {
    name: "Ahad",
    age: 22
};

// Readonly properties -
// What if you want to prevent reassignment of a particular property?
// Readonly modifier prevents reassignment through that property in TypeScript.
const user2: {
    readonly id: number;
    name: string;
} = {
    id: 101,
    name: "Ahad"
};

// Type aliases — giving types a name
/*Writing the same object structure repeatedly would be annoying.

Imagine your application has 30 functions that work with users.

You don't want to repeatedly write:
{
    name: string;
    age: number;
    email: string;
}*/

// Instead, create a type alias.
type User = {
    name: string;
    id: number
    age: number;
    email: string;
    isAdmin: boolean;
    phone?: number | string;
};

const user3: User = {
    name: "Yashi",
    id: 104,
    age: 25,
    email: "yas@ex.com",
    isAdmin: false,
    phone: 888999
};

const user4: User = {
    name: "Ahad",
    id: 105,
    age: 21,
    email: "ahad@example.com",
    isAdmin: true,
}

// You can also use the alias in function parameters:
function displayUser(user: User): void {
    console.log(user.name);
    console.log(user.email);
}

displayUser(user3);

// Function types
function add(a: number, b: number): number {
    return a + b;
}

console.log(add(10, 20));

// Return type: void
// What if a function doesn't return anything meaningful?
// void indicates that the function's return value should
// not be used as a meaningful result.
// For a normal function body that doesn't return anything,
// TypeScript can infer void too.
function sayHello(name: string): void {
    console.log(`Hello, ${name}`);
};

// Return type: boolean
function isKid(age: number): boolean {
    return age <= 15;
}

// Optional parameters
// The ? makes the parameter optional.
function sayBye(name: string, age?: number): void {
    console.log("Bye", name);

    if (age !== undefined) {
        console.log(age);
    }
}

sayBye("Reem");
sayBye("Eram", 19);

// Default parameters
function grt(name: string = "Guest"): void {
    console.log(`Hello, ${name}`);
}

grt("Sia");
grt();

// Union types — a variable can accept multiple specific types
let id: number | string = 103;
id = "USER-103";

// Type narrowing with unions
function printId(id: number | string): void {
    if (typeof id === "string") {
        console.log(id.toLocaleUpperCase());
    } else {
        console.log(id.toFixed(2));
    }
}

// Literal types — restricting values to specific possibilities
let direction: "left" | "right" = "left";
direction = "right";
console.log(direction);

type OrderStatus = "pending" | "processing" | "shipped" | "delivered";

let orderStatus: OrderStatus = "pending";
console.log("Order Status:", orderStatus);

orderStatus = "shipped";
console.log("Order Status:", orderStatus);

// Interfaces — another way to describe object structures
// So what's the difference between type and interface?
// Both can describe object structures.
// For example, type aliases can represent unions
// Interfaces are particularly useful for describing object
// contracts and can be extended.

/*TypeScript is not runtime validation
This distinction deserves its own section.

Imagine you write:
type User = {
    name: string;
    age: number;
};

Then:
const user: User = {
    name: "Ahad",
    age: 22
};

TypeScript checks your code.

But what happens when your backend receives JSON from an external API?
const response = await fetch("https://example.com/user");

const user = await response.json();

Can TypeScript guarantee that the external server actually returned:
{
  "name": "Ahad",
  "age": 22
}

No.

The external response is runtime data. It might be malformed, incomplete, or completely different.

TypeScript cannot inspect an external server's response before it arrives.

You need runtime validation for untrusted data.

Later, we'll learn tools and techniques such as:
- Type guards.
- Runtime validation.
- Zod.
- Safe API request handling.
This matters enormously in backend development.

TypeScript checks your assumptions about code. Runtime validation checks actual data.*/

/*What is tsconfig.json?
Think of it as the configuration file for your TypeScript project.

Instead of repeatedly telling TypeScript how to check and compile your files through terminal commands, you define those settings in one place.

For example:
- Which TypeScript files belong to the project?
- Which JavaScript version should the compiler target?
- Should strict type-checking be enabled?
- Where should compiled JavaScript files go?
- Should JavaScript files be generated at all?*/

// Exercise 4 — Functions
function calculateArea(width: number, height: number): number {
    return width * height;
}

console.log(calculateArea(80, 90));

function isAdult(age: number): boolean {
    return age >= 18;
}

console.log(isAdult(21));

function formatUser(user: User): string {
    return `Hello ${user.name}, your email is ${user.email}`;
};

console.log(formatUser(user3));

// Exercise 6 — Literal types
type paymentStatus = "pending" | "completed" | "failed";

function logPaymentStatus(status: paymentStatus): void {
    console.log("Payment status:", status);
}

logPaymentStatus("pending");
