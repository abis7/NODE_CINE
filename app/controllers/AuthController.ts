import { AuthModel } from "../models/AuthModel";
import { Utils } from "../../config/tools/Utils";
import { CustomExceptions } from "../../config/tools/CustomExceptions";

class AuthController {
    // Registro de usuario
    static async signUp(req: any, res: any) {
        try {
            const { nombre, apellidos, email, password, telefono } = req.body;
            
            if (Utils.hasEmptyParams([nombre, apellidos, email, password])) {
                throw new CustomExceptions("missing_required_fields");
            }
            
            const result = await AuthModel.signUp(nombre, apellidos, email, password, telefono || '');
            res.json(result);
        } catch (error) {
            if (error instanceof CustomExceptions) {
                res.status(400).json(error.GetOptions);
            } else {
                console.error('SignUp error:', error);
                res.status(500).json({ error: true, message: "internal_server_error" });
            }
        }
    }

    // Inicio de sesión
    static async signIn(req: any, res: any) {
        try {
            const { email, password } = req.body;
            
            if (Utils.hasEmptyParams([email, password])) {
                throw new CustomExceptions("missing_required_fields");
            }
            
            const result = await AuthModel.signIn(email, password);
            res.json(result);
        } catch (error) {
            if (error instanceof CustomExceptions) {
                res.status(400).json(error.GetOptions);
            } else {
                console.error('SignIn error:', error);
                res.status(500).json({ error: true, message: "internal_server_error" });
            }
        }
    }

    // Editar perfil
    static async updateProfile(req: any, res: any) {
        try {
            const { nombre, apellidos, telefono } = req.body;
            const userId = req.user.id; // Del JWT middleware
            
            if (Utils.hasEmptyParams([nombre, apellidos])) {
                throw new CustomExceptions("missing_required_fields");
            }
            
            const result = await AuthModel.updateProfile(userId, nombre, apellidos, telefono || '');
            res.json(result);
        } catch (error) {
            if (error instanceof CustomExceptions) {
                res.status(400).json(error.GetOptions);
            } else {
                console.error('UpdateProfile error:', error);
                res.status(500).json({ error: true, message: "internal_server_error" });
            }
        }
    }

    // Solicitar cambio de contraseña desde perfil
    static async requestPasswordChange(req: any, res: any) {
        try {
            const userId = req.user.id;
            const email = req.user.email;
            
            const result = await AuthModel.requestPasswordChange(userId, email);
            res.json(result);
        } catch (error) {
            if (error instanceof CustomExceptions) {
                res.status(400).json(error.GetOptions);
            } else {
                console.error('RequestPasswordChange error:', error);
                res.status(500).json({ error: true, message: "internal_server_error" });
            }
        }
    }

    // Solicitar recuperación de contraseña (Olvidé mi contraseña)
    static async forgotPassword(req: any, res: any) {
        try {
            const { email } = req.body;
            
            if (Utils.hasEmptyParams([email])) {
                throw new CustomExceptions("missing_required_fields");
            }
            
            const result = await AuthModel.requestPasswordReset(email);
            res.json(result);
        } catch (error) {
            if (error instanceof CustomExceptions) {
                res.status(400).json(error.GetOptions);
            } else {
                console.error('ForgotPassword error:', error);
                res.status(500).json({ error: true, message: "internal_server_error" });
            }
        }
    }

    // Verificar código de recuperación
    static async verifyCode(req: any, res: any) {
        try {
            const { email, code } = req.body;
            
            if (Utils.hasEmptyParams([email, code])) {
                throw new CustomExceptions("missing_required_fields");
            }
            
            const result = await AuthModel.verifyResetCode(email, code);
            res.json(result);
        } catch (error) {
            if (error instanceof CustomExceptions) {
                res.status(400).json(error.GetOptions);
            } else {
                console.error('VerifyCode error:', error);
                res.status(500).json({ error: true, message: "internal_server_error" });
            }
        }
    }

    // Resetear contraseña
    static async resetPassword(req: any, res: any) {
        try {
            const { userId, newPassword } = req.body;
            
            if (Utils.hasEmptyParams([userId, newPassword])) {
                throw new CustomExceptions("missing_required_fields");
            }
            
            const result = await AuthModel.resetPassword(userId, newPassword);
            res.json(result);
        } catch (error) {
            if (error instanceof CustomExceptions) {
                res.status(400).json(error.GetOptions);
            } else {
                console.error('ResetPassword error:', error);
                res.status(500).json({ error: true, message: "internal_server_error" });
            }
        }
    }
}

export { AuthController };