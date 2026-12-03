import express from "express";
import {
    uploadMiddleware,
    handleUpload
} from "../controllers/upload.controller.js";
import asyncHandler from "../utils/asyncHandler.js";

const router = express.Router();

router.post("/", uploadMiddleware, asyncHandler(handleUpload));

export default router;
