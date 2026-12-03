import {
    readData,
    writeData,
    logActivity
} from "../services/json.service.js";

function slugify(text) {
    return String(text || "")
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

function findProjectIndex(projects, key) {
    return projects.findIndex((p) => p.slug === key || p.id === key);
}

export const getProjects = async (req, res) => {
    const projects = await readData("projects.json", []);
    res.status(200).json({
        success: true,
        count: projects.length,
        data: projects
    });
};

export const getProjectById = async (req, res) => {
    const projects = await readData("projects.json", []);
    const index = findProjectIndex(projects, req.params.id);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "Project not found"
        });
    }

    res.status(200).json({
        success: true,
        data: projects[index]
    });
};

export const upsertProject = async (req, res) => {
    const body = req.body;
    if (
        !body ||
        typeof body !== "object" ||
        Array.isArray(body) ||
        Object.keys(body).length === 0
    ) {
        return res.status(400).json({
            success: false,
            message: "Valid project payload is required"
        });
    }

    const projects = await readData("projects.json", []);
    const key = req.params.id || body.slug || body.id || slugify(body.title);

    if (!key) {
        return res.status(400).json({
            success: false,
            message: "Project slug or title is required"
        });
    }

    const projectPayload = {
        ...body,
        slug: body.slug || key,
        updatedAt: new Date().toISOString()
    };

    const index = findProjectIndex(projects, key);
    const isUpdate = index >= 0;

    if (isUpdate) {
        projects[index] = {
            ...projects[index],
            ...projectPayload
        };
        await logActivity("Edited Project", projectPayload.title || key, "projects");
    } else {
        projects.push(projectPayload);
        await logActivity("Added Project", projectPayload.title || key, "projects");
    }

    await writeData("projects.json", projects);

    res.status(isUpdate ? 200 : 201).json({
        success: true,
        message: isUpdate
            ? "Project updated successfully"
            : "Project created successfully",
        data: isUpdate ? projects[index] : projectPayload
    });
};

export const deleteProject = async (req, res) => {
    const { id } = req.params;
    const projects = await readData("projects.json", []);
    const index = findProjectIndex(projects, id);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "Project not found"
        });
    }

    const [deleted] = projects.splice(index, 1);
    await writeData("projects.json", projects);
    await logActivity("Deleted Project", deleted.title || id, "projects");

    res.status(200).json({
        success: true,
        message: "Project deleted successfully",
        data: deleted
    });
};
