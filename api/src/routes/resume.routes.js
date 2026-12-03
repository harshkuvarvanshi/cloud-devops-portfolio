import express from "express";

import {
    getResume,
    updateResume
} from "../controllers/resume.controller.js";

import asyncHandler from "../utils/asyncHandler.js";

const router = express.Router();

router.get("/", asyncHandler(getResume));

router.put("/", asyncHandler(updateResume));

export default router;