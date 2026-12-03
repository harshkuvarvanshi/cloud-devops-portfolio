import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const currentFile = fileURLToPath(import.meta.url);
const currentDirectory = path.dirname(currentFile);
const apiRoot = path.resolve(currentDirectory, "../..");

export const dataDirectory = path.resolve(currentDirectory, "../data");
export const uploadsDirectory = path.resolve(apiRoot, "uploads");

function resolveOptionalDir(envValue) {
    if (!envValue) return null;
    const resolved = path.isAbsolute(envValue)
        ? envValue
        : path.resolve(apiRoot, envValue);
    return existsSync(resolved) ? resolved : null;
}

export function getPortfolioDirs() {
    return {
        dataDir: resolveOptionalDir(process.env.PORTFOLIO_DATA_DIR),
        publicDir: resolveOptionalDir(process.env.PORTFOLIO_PUBLIC_DIR),
        assetsDir: resolveOptionalDir(process.env.PORTFOLIO_ASSETS_DIR)
    };
}

const allowedFiles = [
    "skills.json",
    "projects.json",
    "experience.json",
    "certifications.json",
    "profile.json",
    "resume.json",
    "activity.json"
];

const mirrorToPortfolioFiles = new Set([
    "skills.json",
    "projects.json",
    "experience.json",
    "certifications.json",
    "profile.json"
]);

function getFilePath(fileName) {
    if (!allowedFiles.includes(fileName)) {
        throw new Error(`Invalid data file: ${fileName}`);
    }

    return path.join(dataDirectory, fileName);
}

export async function readData(fileName, defaultValue = undefined) {
    const filePath = getFilePath(fileName);
    try {
        const content = await fs.readFile(filePath, "utf-8");
        return JSON.parse(content);
    } catch (err) {
        if (err.code === "ENOENT" && defaultValue !== undefined) {
            return defaultValue;
        }
        throw err;
    }
}

export async function writeData(fileName, data) {
    const filePath = getFilePath(fileName);
    const serialized = JSON.stringify(data, null, 2);

    await fs.mkdir(dataDirectory, { recursive: true });
    await fs.writeFile(filePath, serialized, "utf-8");

    if (mirrorToPortfolioFiles.has(fileName)) {
        const { dataDir } = getPortfolioDirs();
        if (dataDir) {
            await fs.writeFile(path.join(dataDir, fileName), serialized, "utf-8");
        }
    }

    return data;
}

export async function getRecentActivities() {
    const existing = await readData("activity.json", null);
    if (Array.isArray(existing)) {
        return existing;
    }

    const initialLogs = [
        {
            id: "1",
            action: "API Initialized",
            detail: "Backend API connected to canonical portfolio data",
            timestamp: Date.now(),
            type: "profile"
        }
    ];
    await writeData("activity.json", initialLogs);
    return initialLogs;
}

export async function logActivity(action, detail, type) {
    try {
        const logs = await getRecentActivities();
        const entry = {
            id: Date.now().toString(),
            action,
            detail,
            timestamp: Date.now(),
            type
        };
        logs.unshift(entry);
        if (logs.length > 50) {
            logs.length = 50;
        }
        await writeData("activity.json", logs);
    } catch (err) {
        console.error("Error logging activity:", err);
    }
}


export async function getRecentActivities() {
    const existing = await readData("activity.json", null);
    if (Array.isArray(existing)) {
        return existing;
    }

    const initialLogs = [
        {
            id: "1",
            action: "API Initialized",
            detail: "Backend API connected to canonical portfolio data",
            timestamp: Date.now(),
            type: "profile"
        }
    ];
    await writeData("activity.json", initialLogs);
    return initialLogs;
}

export async function logActivity(action, detail, type) {
    try {
        const logs = await getRecentActivities();
        const entry = {
            id: Date.now().toString(),
            action,
            detail,
            timestamp: Date.now(),
            type
        };
        logs.unshift(entry);
        if (logs.length > 50) {
            logs.length = 50;
        }
        await writeData("activity.json", logs);
    } catch (err) {
        console.error("Error logging activity:", err);
    }
}