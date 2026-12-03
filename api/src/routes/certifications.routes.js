import { createResourceRoutes } from "./resource.routes.js";
import certificationsController from "../controllers/certifications.controller.js";

export default createResourceRoutes(certificationsController);