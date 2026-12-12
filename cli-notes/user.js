import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";

const rl = createInterface({
    input: stdin,
    output: stdout
});

try {
    const name = await rl.question("Name: ");
    const age = Number(await rl.question("Age: "));
    const profession = await rl.question("Profession: ");

    console.log();

    console.log("==== PROFILE ====");
    console.log("Name:", name);
    console.log("Age:", age);
    console.log("Profession:", profession);
    console.log("=================")
} finally {
    rl.close();
}
