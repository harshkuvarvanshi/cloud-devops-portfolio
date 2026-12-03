import express from "express";

import {
    getProfile,
    updateProfile
} from "../controllers/profile.controller.js";

import asyncHandler from "../utils/asyncHandler.js";

const router = express.Router();

router.get("/", asyncHandler(getProfile));

router.put("/", asyncHandler(updateProfile));

export default router;