"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const AuthModel_1 = require("../models/AuthModel");
const Utils_1 = require("../../config/tools/Utils");
const CustomExceptions_1 = require("../../config/tools/CustomExceptions");
class AuthController {
    // Registro de usuario
    static signUp(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { nombre, apellidos, email, password, telefono } = req.body;
                if (Utils_1.Utils.hasEmptyParams([nombre, apellidos, email, password])) {
                    throw new CustomExceptions_1.CustomExceptions("missing_required_fields");
                }
                const result = yield AuthModel_1.AuthModel.signUp(nombre, apellidos, email, password, telefono || '');
                res.json(result);
            }
            catch (error) {
                if (error instanceof CustomExceptions_1.CustomExceptions) {
                    res.status(400).json(error.GetOptions);
                }
                else {
                    console.error('SignUp error:', error);
                    res.status(500).json({ error: true, message: "internal_server_error" });
                }
            }
        });
    }
    // Inicio de sesión
    static signIn(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { email, password } = req.body;
                if (Utils_1.Utils.hasEmptyParams([email, password])) {
                    throw new CustomExceptions_1.CustomExceptions("missing_required_fields");
                }
                const result = yield AuthModel_1.AuthModel.signIn(email, password);
                res.json(result);
            }
            catch (error) {
                if (error instanceof CustomExceptions_1.CustomExceptions) {
                    res.status(400).json(error.GetOptions);
                }
                else {
                    console.error('SignIn error:', error);
                    res.status(500).json({ error: true, message: "internal_server_error" });
                }
            }
        });
    }
    // Editar perfil
    static updateProfile(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { nombre, apellidos, telefono } = req.body;
                const userId = req.user.id; // Del JWT middleware
                if (Utils_1.Utils.hasEmptyParams([nombre, apellidos])) {
                    throw new CustomExceptions_1.CustomExceptions("missing_required_fields");
                }
                const result = yield AuthModel_1.AuthModel.updateProfile(userId, nombre, apellidos, telefono || '');
                res.json(result);
            }
            catch (error) {
                if (error instanceof CustomExceptions_1.CustomExceptions) {
                    res.status(400).json(error.GetOptions);
                }
                else {
                    console.error('UpdateProfile error:', error);
                    res.status(500).json({ error: true, message: "internal_server_error" });
                }
            }
        });
    }
    // Solicitar cambio de contraseña desde perfil
    static requestPasswordChange(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const userId = req.user.id;
                const email = req.user.email;
                const result = yield AuthModel_1.AuthModel.requestPasswordChange(userId, email);
                res.json(result);
            }
            catch (error) {
                if (error instanceof CustomExceptions_1.CustomExceptions) {
                    res.status(400).json(error.GetOptions);
                }
                else {
                    console.error('RequestPasswordChange error:', error);
                    res.status(500).json({ error: true, message: "internal_server_error" });
                }
            }
        });
    }
    // Solicitar recuperación de contraseña (Olvidé mi contraseña)
    static forgotPassword(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { email } = req.body;
                if (Utils_1.Utils.hasEmptyParams([email])) {
                    throw new CustomExceptions_1.CustomExceptions("missing_required_fields");
                }
                const result = yield AuthModel_1.AuthModel.requestPasswordReset(email);
                res.json(result);
            }
            catch (error) {
                if (error instanceof CustomExceptions_1.CustomExceptions) {
                    res.status(400).json(error.GetOptions);
                }
                else {
                    console.error('ForgotPassword error:', error);
                    res.status(500).json({ error: true, message: "internal_server_error" });
                }
            }
        });
    }
    // Verificar código de recuperación
    static verifyCode(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { email, code } = req.body;
                if (Utils_1.Utils.hasEmptyParams([email, code])) {
                    throw new CustomExceptions_1.CustomExceptions("missing_required_fields");
                }
                const result = yield AuthModel_1.AuthModel.verifyResetCode(email, code);
                res.json(result);
            }
            catch (error) {
                if (error instanceof CustomExceptions_1.CustomExceptions) {
                    res.status(400).json(error.GetOptions);
                }
                else {
                    console.error('VerifyCode error:', error);
                    res.status(500).json({ error: true, message: "internal_server_error" });
                }
            }
        });
    }
    // Resetear contraseña
    static resetPassword(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { userId, newPassword } = req.body;
                if (Utils_1.Utils.hasEmptyParams([userId, newPassword])) {
                    throw new CustomExceptions_1.CustomExceptions("missing_required_fields");
                }
                const result = yield AuthModel_1.AuthModel.resetPassword(userId, newPassword);
                res.json(result);
            }
            catch (error) {
                if (error instanceof CustomExceptions_1.CustomExceptions) {
                    res.status(400).json(error.GetOptions);
                }
                else {
                    console.error('ResetPassword error:', error);
                    res.status(500).json({ error: true, message: "internal_server_error" });
                }
            }
        });
    }
}
exports.AuthController = AuthController;
