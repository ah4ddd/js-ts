
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const filePath = path.join(process.cwd(), "data", "notes.json");

async function loadNotes() {
    try {
        const data = await readFile(filePath, "utf8");
        return JSON.parse(data);

    } catch (error) {
        if (error.code === "ENOENT") {
            return [];
        }

        throw error;
    }
}

async function saveNotes(notes) {
    await mkdir(path.dirname(filePath), {
        recursive: true
    });

    const data = JSON.stringify(notes, null, 2);

    await writeFile(filePath, data, "utf8");
}

async function main() {
    const rl = createInterface({
        input: stdin,
        output: stdout
    });

    try {
        while (true) {
            console.log("\n===== CLI NOTES MANAGER =====");
            console.log("1. Add a note");
            console.log("2. View notes");
            console.log("3. Exit");

            const choice = await rl.question("\nChoose an option: ");

            if (choice === "1") {
                const title = await rl.question("Note title: ");
                const content = await rl.question("Note content: ");

                const notes = await loadNotes();

                notes.push({
                    id: Date.now(),
                    title,
                    content,
                    createdAt: new Date().toISOString()
                });

                await saveNotes(notes);

                console.log("\nNote saved successfully!");

            } else if (choice === "2") {
                const notes = await loadNotes();

                if (notes.length === 0) {
                    console.log("\nNo notes found.");
                    continue;
                }

                console.log("\n===== YOUR NOTES =====");

                notes.forEach((note, index) => {
                    console.log(`\n${index + 1}. ${note.title}`);
                    console.log(note.content);
                });

            } else if (choice === "3") {
                console.log("\nGoodbye!");
                break;

            } else {
                console.log("\nInvalid option. Try again.");
            }
        }

    } catch (error) {
        console.error("Application error:", error.message);

    } finally {
        rl.close();
    }
}

main();
