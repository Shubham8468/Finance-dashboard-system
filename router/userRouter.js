import express from "express";
import { login, logout, register, updateUserStatus } from "../controller/userController.js";
import { authorizeRoles, isAuthenticated } from "../middlewares/auth.js";

const router = express.Router();

router.post("/register", isAuthenticated, authorizeRoles("Admin"), register);
router.post("/login", login);
router.get("/logout", isAuthenticated, logout);
router.put("/status/:id", isAuthenticated, authorizeRoles("Admin"), updateUserStatus);

export default router;
