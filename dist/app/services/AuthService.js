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
exports.AuthService = void 0;
const DatabaseMethods_1 = require("../../config/database/DatabaseMethods");
class AuthService {
    // Registrar usuario
    static signUp(id, nombre, apellidos, email, password, telefono) {
        return __awaiter(this, void 0, void 0, function* () {
            const queries = [
                {
                    query: `INSERT INTO usuarios (id, nombre, apellidos, email, password, telefono) VALUES (?,?,?,?,?,?)`,
                    params: [id, nombre, apellidos, email, password, telefono]
                }
            ];
            return yield DatabaseMethods_1.DatabaseMethods.save_transaction(queries);
        });
    }
    // Verificar si el email existe
    static checkEmailExists(email) {
        return __awaiter(this, void 0, void 0, function* () {
            const result = yield DatabaseMethods_1.DatabaseMethods.query_one({
                query: `SELECT id FROM usuarios WHERE email = ?`,
                params: [email]
            });
            return result.msg !== null;
        });
    }
    // Obtener usuario por email
    static getUserByEmail(email) {
        return __awaiter(this, void 0, void 0, function* () {
            const result = yield DatabaseMethods_1.DatabaseMethods.query_one({
                query: `SELECT * FROM usuarios WHERE email = ?`,
                params: [email]
            });
            return result.msg;
        });
    }
    // Obtener usuario por ID
    static getUserById(userId) {
        return __awaiter(this, void 0, void 0, function* () {
            const result = yield DatabaseMethods_1.DatabaseMethods.query_one({
                query: `SELECT * FROM usuarios WHERE id = ?`,
                params: [userId]
            });
            return result.msg;
        });
    }
    // Actualizar última sesión
    static updateLastLogin(userId) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield DatabaseMethods_1.DatabaseMethods.save({
                query: `UPDATE usuarios SET fecha_ultima_sesion = NOW() WHERE id = ?`,
                params: [userId]
            });
        });
    }
    // Actualizar perfil
    static updateProfile(userId, nombre, apellidos, telefono) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield DatabaseMethods_1.DatabaseMethods.save({
                query: `UPDATE usuarios SET nombre = ?, apellidos = ?, telefono = ? WHERE id = ?`,
                params: [nombre, apellidos, telefono, userId]
            });
        });
    }
    // Actualizar contraseña
    static updatePassword(userId, newPassword) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield DatabaseMethods_1.DatabaseMethods.save({
                query: `UPDATE usuarios SET password = ? WHERE id = ?`,
                params: [newPassword, userId]
            });
        });
    }
}
exports.AuthService = AuthService;
