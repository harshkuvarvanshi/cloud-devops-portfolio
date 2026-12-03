import fs from "node:fs/promises";
import path from "node:path";
import multer from "multer";
import {
    uploadsDirectory,
    getPortfolioDirs,
    writeData,
    logActivity
} from "../services/json.service.js";

const imageUploadsDir = path.join(uploadsDirectory, "images");

const storage = multer.diskStorage({
    destination: async (req, file, cb) => {
        try {
            const targetDir =
                file.fieldname === "resume" ? uploadsDirectory : imageUploadsDir;
            await fs.mkdir(targetDir, { recursive: true });
            cb(null, targetDir);
        } catch (err) {
            cb(err);
        }
    },
    filename: (req, file, cb) => {
        if (file.fieldname === "resume") {
            cb(null, "resume.pdf");
        } else {
            const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
            const ext = path.extname(file.originalname) || ".png";
            cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
        }
    }
});

export const uploadMiddleware = multer({ storage }).fields([
    { name: "file", maxCount: 1 },
    { name: "resume", maxCount: 1 }
]);

export const handleUpload = async (req, res) => {
    const uploadedFile = req.files?.resume?.[0] || req.files?.file?.[0];

    if (!uploadedFile) {
        return res.status(400).json({
            success: false,
            message: "No file uploaded"
        });
    }

    const { publicDir, assetsDir } = getPortfolioDirs();
    const isResume = uploadedFile.fieldname === "resume";

    if (isResume) {
        if (assetsDir) {
            await fs.copyFile(
                uploadedFile.path,
                path.join(assetsDir, "resume.pdf")
            );
        }
        if (publicDir) {
            await fs.copyFile(
                uploadedFile.path,
                path.join(publicDir, "resume.pdf")
            );
        }

        const resumeMeta = {
            fileName: "resume.pdf",
            url: "/resume.pdf",
            lastUpdated: new Date().toISOString()
        };
        await writeData("resume.json", resumeMeta);
        await logActivity("Uploaded Resume", uploadedFile.originalname, "upload");

        return res.status(200).json({
            success: true,
            url: "/resume.pdf",
            filename: uploadedFile.filename
        });
    }

    if (publicDir) {
        const portfolioImageDir = path.join(publicDir, "images/uploads");
        await fs.mkdir(portfolioImageDir, { recursive: true });
        await fs.copyFile(
            uploadedFile.path,
            path.join(portfolioImageDir, uploadedFile.filename)
        );
    }

    const imageUrl = `/images/uploads/${uploadedFile.filename}`;
    await logActivity("Uploaded Image", uploadedFile.originalname, "upload");

    res.status(200).json({
        success: true,
        url: imageUrl,
        filename: uploadedFile.filename
    });
};
