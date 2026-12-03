import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const currentFile = fileURLToPath(import.meta.url);
const currentDirectory = path.dirname(currentFile);

const dataDirectory = path.resolve(currentDirectory, "../data");

const allowedFiles = [
    "skills.json",
    "projects.json",
    "experience.json",
    "certifications.json",
    "profile.json",
    "resume.json"
];

function getFilePath(fileName) {
    if (!allowedFiles.includes(fileName)) {
        throw new Error("Invalid data file");
    }

    return path.join(dataDirectory, fileName);
}

export async function readData(fileName) {
    const filePath = getFilePath(fileName);
    const content = await fs.readFile(filePath, "utf-8");

    return JSON.parse(content);
}

export async function writeData(fileName, data) {
    const filePath = getFilePath(fileName);

    await fs.writeFile(
        filePath,
        JSON.stringify(data, null, 2),
        "utf-8"
    );

    return data;
}