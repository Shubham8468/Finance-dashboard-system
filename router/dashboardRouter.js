import express from "express";
import { getDashboardSummary } from "../controller/dashboardController.js";
import { authorizeRoles, isAuthenticated } from "../middlewares/auth.js";

const router = express.Router();

router.get("/summary", isAuthenticated, authorizeRoles("Admin", "Analyst", "Viewer"), getDashboardSummary);

export default router;
