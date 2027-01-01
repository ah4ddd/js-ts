// LESSON 28 — Advanced TypeScript
// Intermediate → Advanced > Backend engineering focus

// Understanding TypeScript's type system
// Does TypeScript care whether an object was explicitly declared
// using the User type?
// Or does it care whether the object's structure satisfies the requirements?
// This brings us to structural typing.

// Structural typing
// TypeScript primarily uses structural typing.
// That means compatibility is determined by the structure of a
// value rather than simply by the name of its declared type.

// This works. Why? Because employee contains the properties
// required by User, with compatible types.
// The names User and Employee are different, but their structures match.
type User = {
    name: string;
    age: number;
};

type Employee = {
    name: string;
    age: number;
};

const employee: Employee = {
    name: "John",
    age: 28
};

const user: User = employee;
console.log(user);

// consider: This is allowed. Why?
// Because employee has at least the properties required by User.
// Extra properties don't automatically make a value incompatible.
const employee2 = {
    name: "Ahad",
    age: 21,
    salary: 120000
};

const user2: User = employee2;
console.log(user2);

// However, fresh object literals receive additional excess-property check
// This usually produces an error because salary isn't part of
// the declared User shape.
// TypeScript checks structural compatibility, but also
// performs additional checks in certain contexts to catch likely mistakes.

// You don't necessarily need separate conversion logic
// just because the type names differ.
// If their structures are compatible, TypeScript can allow
// values to flow between them.
// But be careful: identical structures don't necessarily mean
// identical business meaning. A database user, authenticated user,
// and public API user might need separate types even when
// some properties overlap.

// AccountHolder never mentions User, never uses implements User,
// and never shares a prototype with it. tsc accepts it because every
// required property on User (id: number and name: string)
// exists on AccountHolder with a compatible type.
interface bankUser {
    id: number;
    name: string;
}

interface AccountHolder {
    id: number;
    name: string;
}

function greet(user: bankUser): string {
    return `Hello, ${user.name}`;
}

const holder: AccountHolder = { id: 1, name: "Maya" };
// VALID: AccountHolder has every property User requires
console.log(greet(holder));

// Width Subtyping: Extra Properties Are Allowed
// Think about why that works: greet() only reads user.name.
// Having username and email sitting on the object in memory cannot break greet()
const apiPayload = {
    id: 1,
    name: "Leanne Graham",
    username: "Bret",
    email: "Sincere@april.biz",
};

// VALID: apiPayload has id and name, plus extra fields
console.log(greet(apiPayload));

// Type narrowing and type guards
/*You already encountered narrowing in Lesson 27.

Now we're going deeper.

Imagine a function accepts:
function processValue(value: string | number) {
    // What can we safely do here?
}

The variable might be a string or a number.
You cannot immediately call:
value.toUpperCase();

Because the value might be a number.
TypeScript needs evidence.
That evidence is provided through type narrowing.*/

// typeof narrowing
// Inside the first branch, the possible type becomes string.
// Inside the second branch, it becomes number.
// The compiler understands this from the condition.
function processValue(value: string | number): void {
    if (typeof value == "string") {
        console.log(value.toUpperCase());
    } else {
        console.log(value.toFixed(2));
    }
}

processValue("Ninety-nine")

// Truthiness narrowing
function printName(name: string | null): void {
    if (name) {
        console.log(name.toUpperCase());
    }
}

printName("Zara");

// in narrowing
// Imagine an application supports two types of users:
type Admin = {
    name: string;
    permissions: string[];
};

type Customer = {
    name: string;
    purchasedProducts: number;
};

// The in operator checks whether a property exists on an object.
// TypeScript uses that information to narrow the union.
function displayUser(user: Admin | Customer): void {
    if ("permissions" in user) {
        console.log("Admin:", user.permissions);
    } else {
        console.log("Customer:", user.purchasedProducts);
    }
}

// instanceof narrowing
class Dog {
    bark(): void {
        console.log("Woof!");
    }
}

class Cat {
    meow(): void {
        console.log("Meow!");
    }
}

const cat = new Cat();

// instanceof checks the object's prototype chain at runtime.
// TypeScript uses the result to narrow the type.
function makeSound(animal: Dog | Cat): void {
    if (animal instanceof Dog) {
        animal.bark();
    } else {
        animal.meow();
    }
}

makeSound(cat);

// Custom type guards
// Now we're getting into more advanced territory.
// Suppose you receive an unknown value and need to determine
// whether it's a valid user object.
// You can write your own type guard.

// Notice this: value is User
// This is a type predicate.
// It tells TypeScript:
// "If this function returns true, treat the supplied value as a User."
type ForUser = {
    name: string;
    age: number;
};

function isUser(value: unknown): value is ForUser {
    if (typeof value !== "object" || value === null) {
        return false;
    }

    return (
        "name" in value &&
        "age" in value &&
        typeof value.name === "string" &&
        typeof value.age === "number"
    );
}

const input: unknown = {
    name: "Ahad",
    age: 21
};

// Before the check, input is unknown.
// After the check, TypeScript knows it's a User.
// This is extremely useful when working with external data.
// Important: A type predicate is a promise made by the programmer.
// TypeScript doesn't automatically verify that your custom guard
// is logically correct. A badly written guard can lie to the compiler.
if (isUser(input)) {
    console.log(input.name);
    console.log(input.age);
}

// Generics — one of the most important TypeScript concepts
// Take your JavaScript knowledge of functions.
// What if you want to preserve the relationship between
// the input type and output type?

// First generic function
// T is a type parameter.
// It represents a type that will be determined when the function is used.
// The input uses that type.
// The output uses the same type.
function identity<T>(value: T): T {
    return value;
}

const numberResult = identity<number>(100);
const stringResult = identity<string>("Bjork");
console.log(numberResult, stringResult);

// You can also let TypeScript infer the generic type:

// Why generics matter
/*Imagine you're building a backend API.

You might want a reusable function that wraps data in a standard response format.

Without generics:
type ApiResponse = {
    data: any;
    success: boolean;
};
The any makes the response data effectively untyped.

With generics:
type ApiResponse<T> = {
    data: T;
    success: boolean;
};

Now you can create different response types:
type User = {
    id: number;
    name: string;
};

type Product = {
    id: number;
    title: string;
    price: number;
};

const userResponse: ApiResponse<User> = {
    data: {
        id: 1,
        name: "Ahad"
    },
    success: true
};

const productResponse: ApiResponse<Product> = {
    data: {
        id: 10,
        title: "Laptop",
        price: 60000
    },
    success: true
};

One generic structure. Different data types.
That's reusable type design.*/

// Generic arrays, TypeScript infers:
// firstNumber: number | undefined
// firstName: string | undefined
// Why include undefined?
// Because the array might be empty.
// This is a nice example of how noUncheckedIndexedAccess
// in your configuration influences the type of indexed access.
function getFirst<T>(items: T[]): T | undefined {
    return items[0];
}

const firstNumber = getFirst([10, 20, 30]);
const firstName = getFirst(["Ahad", "John", "David"]);

// Generic constraints
// What if you want a generic function that only accepts
// objects containing an id?
// You can constrain the generic.
// means T must satisfy the required structure
// The generic can accept additional properties,
// but the required structure must exist.
function getId<T extends { id: number }>(item: T): number {
    return item.id;
}

console.log(getId({ id: 101, name: "Diya" }));

// Multiple generic parameters
function pair<T, U>(first: T, second: U): [T, U] {
    return [first, second];
}

console.log(pair("me", "her"));

// This introduces another concept: tuples.
// A tuple is an array-like structure with a known type at each position.
// Unlike an ordinary array, each position has its own specified type.
const userRecord: [number, string, boolean] = [
    101,
    "Ahad",
    true
];

// Interfaces, intersections and type composition
interface Users {
    id: number,
    name: string
}

// Admin inherits the properties of User and adds its own property.
interface Admins extends Users {
    permissions: string[]
}

const admin: Admins = {
    id: 1,
    name: "Ahad",
    permissions: ["read", "write", "delete"]
};

// Intersection types
// What if you want to combine two existing types?
type Account = {
    email: string,
    isActive: boolean
}

type UserAccount = Users & Account

// The resulting type must satisfy both structures.
const account: UserAccount = {
    id: 2,
    name: "Rey",
    email: "Rey@example.com",
    isActive: true
};

// Difference between union and intersection
// This is important.
// A | B: value can satisfy A OR B.
// A & B: value must satisfy A AND B.
// Don't confuse them.

// Utility types — TypeScript gives you reusable type transformations
