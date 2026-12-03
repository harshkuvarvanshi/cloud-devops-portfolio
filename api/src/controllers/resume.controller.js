import {
    readData,
    writeData
} from "../services/json.service.js";

export const getResume = async (req, res) => {
    const resume = await readData("resume.json");

    res.status(200).json({
        success: true,
        data: resume
    });
};

export const updateResume = async (req, res) => {
    const { fileName, url } = req.body;

    if (
        typeof fileName !== "string" ||
        typeof url !== "string" ||
        !fileName.trim() ||
        !url.trim()
    ) {
        return res.status(400).json({
            success: false,
            message: "A valid fileName and URL are required"
        });
    }

    const resume = {
        fileName,
        url,
        lastUpdated: new Date().toISOString()
    };

    await writeData("resume.json", resume);

    res.status(200).json({
        success: true,
        message: "Resume information updated successfully",
        data: resume
    });
};