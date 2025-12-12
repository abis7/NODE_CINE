import { DatabaseMethods } from "../../config/database/DatabaseMethods";
import { Utils } from "../../config/tools/Utils";
import { CustomExceptions } from "../../config/tools/CustomExceptions";
import e from "express";

class AuthService {
    static async signUp(id:string, name: string, email: string, password: string, phone: string) {
        const queries =[
            {
                query: `INSERT INTO users (Id, Name, Email, Phone, Password) VALUES (?,?,?,?,?)`,
                params: [id, name, email, phone, password]
            }
        ];
        return await DatabaseMethods.save_transaction(queries);
    }
}

export { AuthService };