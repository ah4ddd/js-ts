import { readFile, writeFile, appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

const product = {
    id: 101,
    name: "Laptop",
    price: 60000,
    inStock: true
};

const filePath = path.join(import.meta.dirname, "data", "product.json");

try {
    await mkdir(path.dirname(filePath), { recursive: true });
    const jsonData = JSON.stringify(product, null, 2);
    await writeFile(filePath, jsonData, "utf8");

    const content = JSON.parse(await readFile(filePath, "utf8"));
    console.log("Product Name:", content.name);
    console.log("Product price:", content.price);
} catch (error) {
    console.log("Filesystem error:", error.message);
};
