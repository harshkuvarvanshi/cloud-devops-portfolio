import express from "express";
import {
    getProjects,
    getProjectById,
    upsertProject,
    deleteProject
} from "../controllers/projects.controller.js";
import asyncHandler from "../utils/asyncHandler.js";

const router = express.Router();

router.get("/", asyncHandler(getProjects));
router.get("/:id", asyncHandler(getProjectById));
router.post("/", asyncHandler(upsertProject));
router.put("/:id", asyncHandler(upsertProject));
router.delete("/:id", asyncHandler(deleteProject));

export default router;
