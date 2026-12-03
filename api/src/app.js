import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import path from "node:path";
import { existsSync } from "node:fs";

import authRoutes from "./routes/auth.routes.js";
import statsRoutes from "./routes/stats.routes.js";
import profileRoutes from "./routes/profile.routes.js";
import skillsRoutes from "./routes/skills.routes.js";
import projectsRoutes from "./routes/projects.routes.js";
import experienceRoutes from "./routes/experience.routes.js";
import certificationsRoutes from "./routes/certifications.routes.js";
import resumeRoutes from "./routes/resume.routes.js";
import uploadRoutes from "./routes/upload.routes.js";
import { getActivity } from "./controllers/stats.controller.js";
import asyncHandler from "./utils/asyncHandler.js";
import {
    uploadsDirectory,
    getPortfolioDirs
} from "./services/json.service.js";
import {
    notFound,
    errorHandler
} from "./middleware/error.middleware.js";

const app = express();

app.use(
    helmet({
        crossOriginResourcePolicy: { policy: "cross-origin" }
    })
);

app.use(express.json({ limit: "10mb" }));

const rawOrigins =
    process.env.CORS_ORIGINS ||
    process.env.ADMIN_ORIGIN ||
    "http://localhost:3000,http://localhost:5173,http://localhost:4321";

const allowedOrigins = rawOrigins
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

app.use(
    cors({
        origin(origin, callback) {
            if (!origin || allowedOrigins.includes(origin)) {
                return callback(null, true);
            }
            return callback(new Error(`Origin not allowed by CORS: ${origin}`));
        },
        methods: ["GET", "POST", "PUT", "DELETE"],
        credentials: true
    })
);

app.use((req, res, next) => {
    const start = Date.now();
    res.on("finish", () => {
        console.log(
            `${req.method} ${req.originalUrl} -> ${res.statusCode} (${Date.now() - start}ms)`
        );
    });
    next();
});

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 500,
    standardHeaders: "draft-8",
    legacyHeaders: false
});

app.use("/api", limiter);

// Static assets uploaded through the API
app.use("/uploads", express.static(uploadsDirectory));
app.use("/images/uploads", express.static(path.join(uploadsDirectory, "images")));

app.get("/resume.pdf", (req, res, next) => {
    const uploadedResume = path.join(uploadsDirectory, "resume.pdf");
    if (existsSync(uploadedResume)) {
        return res.sendFile(uploadedResume);
    }
    const { assetsDir } = getPortfolioDirs();
    if (assetsDir && existsSync(path.join(assetsDir, "resume.pdf"))) {
        return res.sendFile(path.join(assetsDir, "resume.pdf"));
    }
    return next();
});

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Portfolio API is running",
        environment: process.env.NODE_ENV || "development"
    });
});

app.use("/api/auth", authRoutes);
app.use("/api/stats", statsRoutes);
app.get("/api/activity", asyncHandler(getActivity));
app.use("/api/profile", profileRoutes);
app.use("/api/skills", skillsRoutes);
app.use("/api/projects", projectsRoutes);
app.use("/api/experience", experienceRoutes);
app.use("/api/certifications", certificationsRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api/upload", uploadRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
