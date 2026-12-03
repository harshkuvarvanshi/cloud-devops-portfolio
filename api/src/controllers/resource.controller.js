import { randomUUID } from "node:crypto";
import {
    readData,
    writeData,
    logActivity
} from "../services/json.service.js";

export function createResourceController(fileName, options = {}) {
    const activityType = options.activityType || "profile";
    const resourceLabel = options.resourceLabel || "Resource";

    const getAll = async (req, res) => {
        const data = await readData(fileName, []);

        res.status(200).json({
            success: true,
            count: data.length,
            data
        });
    };

    const getById = async (req, res) => {
        const data = await readData(fileName, []);

        const item = data.find(
            (entry, idx) =>
                entry.id === req.params.id || String(idx) === req.params.id
        );

        if (!item) {
            return res.status(404).json({
                success: false,
                message: `${resourceLabel} not found`
            });
        }

        res.status(200).json({
            success: true,
            data: item
        });
    };

    const replaceAll = async (req, res) => {
        if (!Array.isArray(req.body)) {
            return res.status(400).json({
                success: false,
                message: `Expected an array for ${resourceLabel}`
            });
        }

        await writeData(fileName, req.body);
        await logActivity(
            `Updated ${resourceLabel}`,
            `${req.body.length} ${resourceLabel.toLowerCase()} entries saved`,
            activityType
        );

        res.status(200).json({
            success: true,
            message: `${resourceLabel} updated successfully`,
            count: req.body.length,
            data: req.body
        });
    };

    const create = async (req, res) => {
        const data = await readData(fileName, []);

        if (
            !req.body ||
            typeof req.body !== "object" ||
            Array.isArray(req.body) ||
            Object.keys(req.body).length === 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid JSON request body is required"
            });
        }

        const newItem = {
            ...req.body,
            id: req.body.id || randomUUID()
        };

        data.push(newItem);

        await writeData(fileName, data);
        await logActivity(
            `Added ${resourceLabel}`,
            newItem.title || newItem.role || newItem.name || newItem.id,
            activityType
        );

        res.status(201).json({
            success: true,
            message: `${resourceLabel} created successfully`,
            data: newItem
        });
    };

    const update = async (req, res) => {
        const data = await readData(fileName, []);

        const index = data.findIndex(
            (entry, idx) =>
                entry.id === req.params.id || String(idx) === req.params.id
        );

        if (index === -1) {
            return res.status(404).json({
                success: false,
                message: `${resourceLabel} not found`
            });
        }

        if (
            !req.body ||
            typeof req.body !== "object" ||
            Array.isArray(req.body) ||
            Object.keys(req.body).length === 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid JSON request body is required"
            });
        }

        const { id, ...updates } = req.body;

        data[index] = {
            ...data[index],
            ...updates,
            ...(data[index].id ? { id: data[index].id } : {})
        };

        await writeData(fileName, data);
        await logActivity(
            `Updated ${resourceLabel}`,
            data[index].title || data[index].role || req.params.id,
            activityType
        );

        res.status(200).json({
            success: true,
            message: `${resourceLabel} updated successfully`,
            data: data[index]
        });
    };

    const remove = async (req, res) => {
        const data = await readData(fileName, []);

        const index = data.findIndex(
            (entry, idx) =>
                entry.id === req.params.id || String(idx) === req.params.id
        );

        if (index === -1) {
            return res.status(404).json({
                success: false,
                message: `${resourceLabel} not found`
            });
        }

        const deletedItem = data[index];
        data.splice(index, 1);

        await writeData(fileName, data);
        await logActivity(
            `Deleted ${resourceLabel}`,
            deletedItem.title || deletedItem.role || req.params.id,
            activityType
        );

        res.status(200).json({
            success: true,
            message: `${resourceLabel} deleted successfully`,
            data: deletedItem
        });
    };

    return {
        getAll,
        getById,
        replaceAll,
        create,
        update,
        remove
    };
}
