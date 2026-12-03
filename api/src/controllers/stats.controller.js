import {
    readData,
    getRecentActivities
} from "../services/json.service.js";

export const getStats = async (req, res) => {
    const [skills, projects, certifications, experience, recentChanges] =
        await Promise.all([
            readData("skills.json", { skillCategories: [], popularTools: [] }),
            readData("projects.json", []),
            readData("certifications.json", []),
            readData("experience.json", []),
            getRecentActivities()
        ]);

    const categories = Array.isArray(skills?.skillCategories)
        ? skills.skillCategories
        : Array.isArray(skills)
            ? skills
            : [];

    let toolsCount = 0;
    for (const cat of categories) {
        if (Array.isArray(cat.groups)) {
            for (const group of cat.groups) {
                if (Array.isArray(group.tools)) {
                    toolsCount += group.tools.length;
                }
            }
        }
    }

    res.status(200).json({
        success: true,
        data: {
            categoriesCount: categories.length,
            toolsCount,
            projectsCount: Array.isArray(projects) ? projects.length : 0,
            certificationsCount: Array.isArray(certifications)
                ? certifications.length
                : 0,
            experienceCount: Array.isArray(experience) ? experience.length : 0,
            lastUpdated: recentChanges[0]?.timestamp || Date.now(),
            recentChanges: recentChanges.slice(0, 5)
        }
    });
};

export const getActivity = async (req, res) => {
    const activities = await getRecentActivities();
    res.status(200).json({
        success: true,
        count: activities.length,
        data: activities
    });
};
