import express from "express";
import { getStats } from "../controllers/stats.controller.js";
import asyncHandler from "../utils/asyncHandler.js";

const router = express.Router();

router.get("/", asyncHandler(getStats));

export default router;
