import express from "express";
import { createRecord, deleteRecord, getRecords, updateRecord } from "../controller/financeController.js";
import { authorizeRoles, isAuthenticated } from "../middlewares/auth.js";

const router = express.Router();

router.post("/create", isAuthenticated, authorizeRoles("Admin"), createRecord);
router.get("/all", isAuthenticated, authorizeRoles("Admin", "Analyst"), getRecords);
router.put("/update/:id", isAuthenticated, authorizeRoles("Admin"), updateRecord);
router.delete("/delete/:id", isAuthenticated, authorizeRoles("Admin"), deleteRecord);

export default router;
