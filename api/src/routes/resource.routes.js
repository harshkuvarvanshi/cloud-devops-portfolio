import express from "express";
import asyncHandler from "../utils/asyncHandler.js";

export function createResourceRoutes(controller) {
    const router = express.Router();

    router.get("/", asyncHandler(controller.getAll));

    if (controller.replaceAll) {
        router.put("/", asyncHandler(controller.replaceAll));
    }

    router.get("/:id", asyncHandler(controller.getById));

    router.post("/", asyncHandler(controller.create));

    router.put("/:id", asyncHandler(controller.update));

    router.delete("/:id", asyncHandler(controller.remove));

    return router;
}
