import { readFile, writeFile, appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

const filePath = path.join(import.meta.dirname, "data", "journal.txt");

const day1 = "Day 1: Started learning Node.js.";
const day2 = "\nDay 2: Learned filesystem operations.";
try {
    await mkdir(path.dirname(filePath), { recursive: true });
    await writeFile(filePath, day1, "utf8");
    await appendFile(filePath, day2, "utf8")

    const content = await readFile(filePath, "utf8");
    console.log(content);
} catch (error) {
    console.log("Filesystem error:", error.message);
}
