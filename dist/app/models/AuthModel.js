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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthModel = void 0;
const AuthService_1 = require("../services/AuthService");
const Utils_1 = require("../../config/tools/Utils");
const CustomExceptions_1 = require("../../config/tools/CustomExceptions");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
class AuthModel {
    // Registrar nuevo usuario
    static signUp(nombre, apellidos, email, password, telefono) {
        return __awaiter(this, void 0, void 0, function* () {
            const id = Utils_1.Utils.UUID();
            const password_with_hash = yield Utils_1.Utils.hash(password);
            // Verificar si el email ya existe
            const emailExists = yield AuthService_1.AuthService.checkEmailExists(email);
            if (emailExists) {
                throw new CustomExceptions_1.CustomExceptions("email_already_exists");
            }
            // Insertar usuario
            const result = yield AuthService_1.AuthService.signUp(id, nombre, apellidos, email, password_with_hash, telefono);
            // Si el registro fue exitoso, enviar correo de bienvenida
            if (!result.error) {
                yield this.sendWelcomeEmail(email, nombre);
            }
            return result;
        });
    }
    // Inicio de sesión
    static signIn(email, password) {
        return __awaiter(this, void 0, void 0, function* () {
            const user = yield AuthService_1.AuthService.getUserByEmail(email);
            if (!user) {
                throw new CustomExceptions_1.CustomExceptions("invalid_credentials");
            }
            if (!user.activo) {
                throw new CustomExceptions_1.CustomExceptions("user_inactive");
            }
            const isPasswordValid = yield Utils_1.Utils.verify(password, user.password);
            if (!isPasswordValid) {
                throw new CustomExceptions_1.CustomExceptions("invalid_credentials");
            }
            yield AuthService_1.AuthService.updateLastLogin(user.id);
            const token = jsonwebtoken_1.default.sign({
                id: user.id,
                email: user.email,
                nombre: user.nombre,
                apellidos: user.apellidos
            }, process.env.JWT_SECRET || 'your-secret-key', { expiresIn: '24h' });
            return {
                error: false,
                msg: "login_successful",
                data: {
                    token,
                    user: {
                        id: user.id,
                        nombre: user.nombre,
                        apellidos: user.apellidos,
                        email: user.email,
                        telefono: user.telefono
                    }
                }
            };
        });
    }
    // Editar perfil
    static updateProfile(userId, nombre, apellidos, telefono) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield AuthService_1.AuthService.updateProfile(userId, nombre, apellidos, telefono);
        });
    }
    // Solicitar cambio de contraseña (.NET envía el código)
    static requestPasswordReset(email) {
        return __awaiter(this, void 0, void 0, function* () {
            const user = yield AuthService_1.AuthService.getUserByEmail(email);
            if (!user) {
                throw new CustomExceptions_1.CustomExceptions("user_not_found");
            }
            // .NET API genera y envía el código
            yield this.sendVerificationCode(email, user.nombre);
            return {
                error: false,
                msg: "verification_code_sent",
                data: { email }
            };
        });
    }
    // Verificar código usando .NET API
    static verifyResetCode(email, code) {
        return __awaiter(this, void 0, void 0, function* () {
            const user = yield AuthService_1.AuthService.getUserByEmail(email);
            if (!user) {
                throw new CustomExceptions_1.CustomExceptions("user_not_found");
            }
            // Verificar código con .NET API (CheckoutModel)
            const isValid = yield this.verifyCode(user.nombre, code);
            if (!isValid) {
                throw new CustomExceptions_1.CustomExceptions("invalid_code");
            }
            return {
                error: false,
                msg: "code_verified",
                data: { userId: user.id }
            };
        });
    }
    // Resetear contraseña
    static resetPassword(userId, newPassword) {
        return __awaiter(this, void 0, void 0, function* () {
            const password_with_hash = yield Utils_1.Utils.hash(newPassword);
            return yield AuthService_1.AuthService.updatePassword(userId, password_with_hash);
        });
    }
    // Solicitar cambio de contraseña desde perfil
    static requestPasswordChange(userId, email) {
        return __awaiter(this, void 0, void 0, function* () {
            const user = yield AuthService_1.AuthService.getUserById(userId);
            if (!user) {
                throw new CustomExceptions_1.CustomExceptions("user_not_found");
            }
            yield this.sendPasswordChangeCode(email, user.nombre);
            return {
                error: false,
                msg: "verification_code_sent"
            };
        });
    }
    // ============ Llamadas a .NET API ============
    // POST /api/Pipedream/welcome
    static sendWelcomeEmail(email, nombre) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const response = yield fetch(`${this.DOTNET_API_URL}/welcome`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        userName: nombre,
                        email: email
                    })
                });
                if (!response.ok) {
                    console.error('Error sending welcome email:', yield response.text());
                }
                else {
                    console.log('Welcome email sent via .NET API');
                }
            }
            catch (error) {
                console.error('Error calling .NET API for welcome email:', error);
                // No lanzamos error para no interrumpir el registro
            }
        });
    }
    // POST /api/Pipedream/code
    static sendVerificationCode(email, nombre) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const response = yield fetch(`${this.DOTNET_API_URL}/code`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        userName: nombre,
                        email: email
                    })
                });
                if (!response.ok) {
                    throw new CustomExceptions_1.CustomExceptions("error_sending_code");
                }
                console.log('Verification code sent via .NET API');
            }
            catch (error) {
                console.error('Error calling .NET API for verification code:', error);
                throw new CustomExceptions_1.CustomExceptions("error_sending_code");
            }
        });
    }
    // POST /api/Pipedream/code (mismo endpoint para cambio de contraseña)
    static sendPasswordChangeCode(email, nombre) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const response = yield fetch(`${this.DOTNET_API_URL}/code`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        userName: nombre,
                        email: email
                    })
                });
                if (!response.ok) {
                    throw new CustomExceptions_1.CustomExceptions("error_sending_code");
                }
                console.log('Password change code sent via .NET API');
            }
            catch (error) {
                console.error('Error calling .NET API for password change:', error);
                throw new CustomExceptions_1.CustomExceptions("error_sending_code");
            }
        });
    }
    // POST /api/Pipedream/checkout - Verificar código
    static verifyCode(userName, code) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const response = yield fetch(`${this.DOTNET_API_URL}/checkout`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        key: userName,
                        value: parseInt(code)
                    })
                });
                if (!response.ok) {
                    return false;
                }
                const result = yield response.json();
                return !result.error;
            }
            catch (error) {
                console.error('Error verifying code with .NET API:', error);
                return false;
            }
        });
    }
}
exports.AuthModel = AuthModel;
// URL base de tu API .NET
AuthModel.DOTNET_API_URL = "http://localhost:5199/api/Pipedream";
