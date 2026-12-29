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
