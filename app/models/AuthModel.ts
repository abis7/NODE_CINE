import { AuthService } from "../services/AuthService";
import { Utils } from "../../config/tools/Utils";
import { CustomExceptions } from "../../config/tools/CustomExceptions";
import jwt from "jsonwebtoken";
import { IUser } from "../interfaces/interface";

class AuthModel {
    // URL base de tu API .NET
    private static DOTNET_API_URL = "http://localhost:5199/api/Pipedream";

    // Registrar nuevo usuario
    static async signUp(nombre: string, apellidos: string, email: string, password: string, telefono: string) {
        const id = Utils.UUID();
        const password_with_hash = await Utils.hash(password);
        
        // Verificar si el email ya existe
        const emailExists = await AuthService.checkEmailExists(email);
        if (emailExists) {
            throw new CustomExceptions("email_already_exists");
        }
        
        // Insertar usuario
        const result = await AuthService.signUp(id, nombre, apellidos, email, password_with_hash, telefono);
        
        // Si el registro fue exitoso, enviar correo de bienvenida
        if (!result.error) {
            await this.sendWelcomeEmail(email, nombre);
        }
        
        return result;
    }

    // Inicio de sesión
    static async signIn(email: string, password: string) {
        const user: IUser | null = await AuthService.getUserByEmail(email);
        
        if (!user) {
            throw new CustomExceptions("invalid_credentials");
        }

        if (!user.activo) {
            throw new CustomExceptions("user_inactive");
        }

        const isPasswordValid = await Utils.verify(password, user.password);
        
        if (!isPasswordValid) {
            throw new CustomExceptions("invalid_credentials");
        }

        await AuthService.updateLastLogin(user.id);

        const token = jwt.sign(
            { 
                id: user.id, 
                email: user.email,
                nombre: user.nombre,
                apellidos: user.apellidos
            },
            process.env.JWT_SECRET || 'your-secret-key',
            { expiresIn: '24h' }
        );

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
    }

    // Editar perfil
    static async updateProfile(userId: string, nombre: string, apellidos: string, telefono: string) {
        return await AuthService.updateProfile(userId, nombre, apellidos, telefono);
    }

    // Solicitar cambio de contraseña (.NET envía el código)
    static async requestPasswordReset(email: string) {
        const user: IUser | null = await AuthService.getUserByEmail(email);
        
        if (!user) {
            throw new CustomExceptions("user_not_found");
        }

        // .NET API genera y envía el código
        await this.sendVerificationCode(email, user.nombre);
        
        return {
            error: false,
            msg: "verification_code_sent",
            data: { email }
        };
    }

    // Verificar código usando .NET API
    static async verifyResetCode(email: string, code: string) {
        const user: IUser | null = await AuthService.getUserByEmail(email);
        
        if (!user) {
            throw new CustomExceptions("user_not_found");
        }

        // Verificar código con .NET API (CheckoutModel)
        const isValid = await this.verifyCode(user.nombre, code);
        
        if (!isValid) {
            throw new CustomExceptions("invalid_code");
        }

        return {
            error: false,
            msg: "code_verified",
            data: { userId: user.id }
        };
    }

    // Resetear contraseña
    static async resetPassword(userId: string, newPassword: string) {
        const password_with_hash = await Utils.hash(newPassword);
        return await AuthService.updatePassword(userId, password_with_hash);
    }

    // Solicitar cambio de contraseña desde perfil
    static async requestPasswordChange(userId: string, email: string) {
        const user: IUser | null = await AuthService.getUserById(userId);
        
        if (!user) {
            throw new CustomExceptions("user_not_found");
        }

        await this.sendPasswordChangeCode(email, user.nombre);
        
        return {
            error: false,
            msg: "verification_code_sent"
        };
    }

    // ============ Llamadas a .NET API ============
    
    // POST /api/Pipedream/welcome
    private static async sendWelcomeEmail(email: string, nombre: string) {
        try {
            const response = await fetch(`${this.DOTNET_API_URL}/welcome`, {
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
                console.error('Error sending welcome email:', await response.text());
            } else {
                console.log('Welcome email sent via .NET API');
            }
        } catch (error) {
            console.error('Error calling .NET API for welcome email:', error);
            // No lanzamos error para no interrumpir el registro
        }
    }

    // POST /api/Pipedream/code
    private static async sendVerificationCode(email: string, nombre: string) {
        try {
            const response = await fetch(`${this.DOTNET_API_URL}/code`, {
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
                throw new CustomExceptions("error_sending_code");
            }

            console.log('Verification code sent via .NET API');
        } catch (error) {
            console.error('Error calling .NET API for verification code:', error);
            throw new CustomExceptions("error_sending_code");
        }
    }

    // POST /api/Pipedream/code (mismo endpoint para cambio de contraseña)
    private static async sendPasswordChangeCode(email: string, nombre: string) {
        try {
            const response = await fetch(`${this.DOTNET_API_URL}/code`, {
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
                throw new CustomExceptions("error_sending_code");
            }

            console.log('Password change code sent via .NET API');
        } catch (error) {
            console.error('Error calling .NET API for password change:', error);
            throw new CustomExceptions("error_sending_code");
        }
    }

    // POST /api/Pipedream/checkout - Verificar código
    private static async verifyCode(userName: string, code: string): Promise<boolean> {
        try {
            const response = await fetch(`${this.DOTNET_API_URL}/checkout`, {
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

            const result = await response.json();
            return !result.error;
        } catch (error) {
            console.error('Error verifying code with .NET API:', error);
            return false;
        }
    }
}

export { AuthModel };