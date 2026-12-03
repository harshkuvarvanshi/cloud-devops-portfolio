import { randomUUID } from "node:crypto";
import { readData, writeData } from "../services/json.service.js";

export function createResourceController(fileName) {

    const getAll = async (req, res) => {
        const data = await readData(fileName);

        res.status(200).json({
            success: true,
            count: data.length,
            data
        });
    };

    const getById = async (req, res) => {
        const data = await readData(fileName);

        const item = data.find(
            entry => entry.id === req.params.id
        );

        if (!item) {
            return res.status(404).json({
                success: false,
                message: "Resource not found"
            });
        }

        res.status(200).json({
            success: true,
            data: item
        });
    };

    const create = async (req, res) => {
        const data = await readData(fileName);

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
            id: randomUUID()
        };

        data.push(newItem);

        await writeData(fileName, data);

        res.status(201).json({
            success: true,
            message: "Resource created successfully",
            data: newItem
        });
    };

    const update = async (req, res) => {
        const data = await readData(fileName);

        const index = data.findIndex(
            entry => entry.id === req.params.id
        );

        if (index === -1) {
            return res.status(404).json({
                success: false,
                message: "Resource not found"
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
            id: data[index].id
        };

        await writeData(fileName, data);

        res.status(200).json({
            success: true,
            message: "Resource updated successfully",
            data: data[index]
        });
    };

    const remove = async (req, res) => {
        const data = await readData(fileName);

        const index = data.findIndex(
            entry => entry.id === req.params.id
        );

        if (index === -1) {
            return res.status(404).json({
                success: false,
                message: "Resource not found"
            });
        }

        const deletedItem = data[index];

        data.splice(index, 1);

        await writeData(fileName, data);

        res.status(200).json({
            success: true,
            message: "Resource deleted successfully",
            data: deletedItem
        });
    };

    return {
        getAll,
        getById,
        create,
        update,
        remove
    };
}