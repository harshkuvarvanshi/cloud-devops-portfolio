import express from "express";
import { login } from "../controllers/auth.controller.js";
import asyncHandler from "../utils/asyncHandler.js";

const router = express.Router();

router.post("/login", asyncHandler(login));

export default router;
