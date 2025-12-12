import { DatabaseMethods } from "../../config/database/DatabaseMethods";
import { IUser } from "../interfaces/interface";

class AuthService {
    // Registrar usuario
    static async signUp(id: string, nombre: string, apellidos: string, email: string, password: string, telefono: string) {
        const queries = [
            {
                query: `INSERT INTO usuarios (id, nombre, apellidos, email, password, telefono) VALUES (?,?,?,?,?,?)`,
                params: [id, nombre, apellidos, email, password, telefono]
            }
        ];
        return await DatabaseMethods.save_transaction(queries);
    }

    // Verificar si el email existe
    static async checkEmailExists(email: string): Promise<boolean> {
        const result = await DatabaseMethods.query_one({
            query: `SELECT id FROM usuarios WHERE email = ?`,
            params: [email]
        });
        return result.msg !== null;
    }

    // Obtener usuario por email
    static async getUserByEmail(email: string): Promise<IUser | null> {
        const result = await DatabaseMethods.query_one({
            query: `SELECT * FROM usuarios WHERE email = ?`,
            params: [email]
        });
        return result.msg as IUser | null;
    }

    // Obtener usuario por ID
    static async getUserById(userId: string): Promise<IUser | null> {
        const result = await DatabaseMethods.query_one({
            query: `SELECT * FROM usuarios WHERE id = ?`,
            params: [userId]
        });
        return result.msg as IUser | null;
    }

    // Actualizar última sesión
    static async updateLastLogin(userId: string) {
        return await DatabaseMethods.save({
            query: `UPDATE usuarios SET fecha_ultima_sesion = NOW() WHERE id = ?`,
            params: [userId]
        });
    }

    // Actualizar perfil
    static async updateProfile(userId: string, nombre: string, apellidos: string, telefono: string) {
        return await DatabaseMethods.save({
            query: `UPDATE usuarios SET nombre = ?, apellidos = ?, telefono = ? WHERE id = ?`,
            params: [nombre, apellidos, telefono, userId]
        });
    }

    // Actualizar contraseña
    static async updatePassword(userId: string, newPassword: string) {
        return await DatabaseMethods.save({
            query: `UPDATE usuarios SET password = ? WHERE id = ?`,
            params: [newPassword, userId]
        });
    }
}

export { AuthService };