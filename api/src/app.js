import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

import profileRoutes from "./routes/profile.routes.js";
import skillsRoutes from "./routes/skills.routes.js";
import projectsRoutes from "./routes/projects.routes.js";
import experienceRoutes from "./routes/experience.routes.js";
import certificationsRoutes from "./routes/certifications.routes.js";
import resumeRoutes from "./routes/resume.routes.js";

import {
    notFound,
    errorHandler
} from "./middleware/error.middleware.js";

const app = express();

app.use(helmet());

app.use(express.json({ limit: "1mb" }));

app.use(
    cors({
        origin: process.env.ADMIN_ORIGIN || "http://localhost:5173",
        methods: ["GET", "POST", "PUT", "DELETE"],
        credentials: true
    })
);

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: "draft-8",
    legacyHeaders: false
});

app.use("/api", limiter);

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Portfolio API is running",
        environment: process.env.NODE_ENV
    });
});

app.use("/api/profile", profileRoutes);
app.use("/api/skills", skillsRoutes);
app.use("/api/projects", projectsRoutes);
app.use("/api/experience", experienceRoutes);
app.use("/api/certifications", certificationsRoutes);
app.use("/api/resume", resumeRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;