import { createResourceRoutes } from "./resource.routes.js";
import projectsController from "../controllers/projects.controller.js";

export default createResourceRoutes(projectsController);