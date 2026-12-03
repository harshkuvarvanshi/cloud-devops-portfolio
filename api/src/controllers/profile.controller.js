import {
    readData,
    writeData,
    logActivity
} from "../services/json.service.js";

export const getProfile = async (req, res) => {
    const profile = await readData("profile.json", {});

    res.status(200).json({
        success: true,
        data: profile
    });
};

export const updateProfile = async (req, res) => {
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

    const currentProfile = await readData("profile.json", {});

    const updatedProfile = {
        ...currentProfile,
        ...req.body
    };

    await writeData("profile.json", updatedProfile);
    await logActivity(
        "Updated Profile Information",
        `${updatedProfile.brandName || "Profile"} details updated`,
        "profile"
    );

    res.status(200).json({
        success: true,
        message: "Profile updated successfully",
        data: updatedProfile
    });
};
