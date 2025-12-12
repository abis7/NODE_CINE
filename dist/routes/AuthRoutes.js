"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const AuthController_1 = require("../app/controllers/AuthController");
const Middleware_1 = require("../config/server/Middleware");
const router = (0, express_1.Router)();
// Rutas públicas (sin autenticación)
router.post("/signup", (0, Middleware_1.Middleware)(0), AuthController_1.AuthController.signUp);
router.post("/signin", (0, Middleware_1.Middleware)(0), AuthController_1.AuthController.signIn);
router.post("/forgot-password", (0, Middleware_1.Middleware)(0), AuthController_1.AuthController.forgotPassword);
router.post("/verify-code", (0, Middleware_1.Middleware)(0), AuthController_1.AuthController.verifyCode);
router.post("/reset-password", (0, Middleware_1.Middleware)(0), AuthController_1.AuthController.resetPassword);
// Rutas protegidas (requieren JWT)
router.put("/profile", (0, Middleware_1.Middleware)(1), AuthController_1.AuthController.updateProfile);
router.post("/request-password-change", (0, Middleware_1.Middleware)(1), AuthController_1.AuthController.requestPasswordChange);
exports.default = router;
