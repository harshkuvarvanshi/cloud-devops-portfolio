import { createResourceRoutes } from "./resource.routes.js";
import skillsController from "../controllers/skills.controller.js";

export default createResourceRoutes(skillsController);