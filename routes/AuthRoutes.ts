import { Router } from "express";
import { AuthController } from "../app/controllers/AuthController";
import { Middleware } from "../config/server/Middleware";

const router = Router();

// Rutas públicas (sin autenticación)
router.post("/signup", Middleware(0), AuthController.signUp);
router.post("/signin", Middleware(0), AuthController.signIn);
router.post("/forgot-password", Middleware(0), AuthController.forgotPassword);
router.post("/verify-code", Middleware(0), AuthController.verifyCode);
router.post("/reset-password", Middleware(0), AuthController.resetPassword);

// Rutas protegidas (requieren JWT)
router.put("/profile", Middleware(1), AuthController.updateProfile);
router.post("/request-password-change", Middleware(1), AuthController.requestPasswordChange);

export default router;