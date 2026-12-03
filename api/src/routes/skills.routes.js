import express from "express";
import {
    getSkills,
    getSkillCategoryById,
    replaceSkills,
    upsertSkillCategory,
    deleteSkillCategory
} from "../controllers/skills.controller.js";
import asyncHandler from "../utils/asyncHandler.js";

const router = express.Router();

router.get("/", asyncHandler(getSkills));
router.put("/", asyncHandler(replaceSkills));
router.post("/", asyncHandler(upsertSkillCategory));
router.post("/category", asyncHandler(upsertSkillCategory));
router.delete("/category/:id", asyncHandler(deleteSkillCategory));
router.get("/:id", asyncHandler(getSkillCategoryById));
router.put("/:id", asyncHandler(upsertSkillCategory));
router.delete("/:id", asyncHandler(deleteSkillCategory));

export default router;
