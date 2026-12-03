import { randomUUID } from "node:crypto";
import {
    readData,
    writeData,
    logActivity
} from "../services/json.service.js";

const DEFAULT_SKILLS = { skillCategories: [], popularTools: [] };

export const getSkills = async (req, res) => {
    const skills = await readData("skills.json", DEFAULT_SKILLS);
    res.status(200).json({
        success: true,
        data: skills
    });
};

export const getSkillCategoryById = async (req, res) => {
    const skills = await readData("skills.json", DEFAULT_SKILLS);
    const categories = skills.skillCategories || [];
    const category = categories.find((cat) => cat.id === req.params.id);

    if (!category) {
        return res.status(404).json({
            success: false,
            message: "Skill category not found"
        });
    }

    res.status(200).json({
        success: true,
        data: category
    });
};

export const replaceSkills = async (req, res) => {
    const body = req.body;
    if (!body || typeof body !== "object" || Array.isArray(body)) {
        return res.status(400).json({
            success: false,
            message: "Valid skills object is required"
        });
    }

    const updated = {
        skillCategories: Array.isArray(body.skillCategories)
            ? body.skillCategories
            : [],
        popularTools: Array.isArray(body.popularTools) ? body.popularTools : []
    };

    await writeData("skills.json", updated);
    await logActivity("Updated Skills & Tools", "Skills structure updated", "skills");

    res.status(200).json({
        success: true,
        message: "Skills updated successfully",
        data: updated
    });
};

export const upsertSkillCategory = async (req, res) => {
    const category = req.body;
    if (
        !category ||
        typeof category !== "object" ||
        Array.isArray(category) ||
        Object.keys(category).length === 0
    ) {
        return res.status(400).json({
            success: false,
            message: "Valid skill category payload is required"
        });
    }

    const skills = await readData("skills.json", DEFAULT_SKILLS);
    if (!Array.isArray(skills.skillCategories)) {
        skills.skillCategories = [];
    }

    const targetId = req.params.id || category.id || randomUUID();
    const payload = { ...category, id: targetId };

    const index = skills.skillCategories.findIndex((c) => c.id === targetId);
    const isUpdate = index >= 0;

    if (isUpdate) {
        skills.skillCategories[index] = payload;
        await logActivity(
            "Updated Skill Category",
            `Edited ${payload.title || payload.shortTitle || targetId}`,
            "skills"
        );
    } else {
        skills.skillCategories.push(payload);
        await logActivity(
            "Added Skill Category",
            `Created ${payload.title || payload.shortTitle || targetId}`,
            "skills"
        );
    }

    await writeData("skills.json", skills);

    res.status(isUpdate ? 200 : 201).json({
        success: true,
        message: isUpdate
            ? "Skill category updated successfully"
            : "Skill category created successfully",
        data: skills
    });
};

export const deleteSkillCategory = async (req, res) => {
    const { id } = req.params;
    const skills = await readData("skills.json", DEFAULT_SKILLS);
    const categories = skills.skillCategories || [];
    const target = categories.find((c) => c.id === id);

    if (!target) {
        return res.status(404).json({
            success: false,
            message: "Skill category not found"
        });
    }

    skills.skillCategories = categories.filter((c) => c.id !== id);
    await writeData("skills.json", skills);
    await logActivity(
        "Deleted Skill Category",
        `Removed ${target.title || target.shortTitle || id}`,
        "skills"
    );

    res.status(200).json({
        success: true,
        message: "Skill category deleted successfully",
        data: skills
    });
};
