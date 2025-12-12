import { Request, Response, NextFunction } from "express";
import { Jwt } from "../tools/Jws";
import crypto from "crypto";
import { error, log } from "console";

const simpleAuth = crypto.createHash('md5').update('aqui va tu contraseña').digest('hex');
log(simpleAuth);
const Middleware = (typeAuth: number) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        const error_res = { error: true, message: "no_token" };
        try {
            const header = req.headers;
            if (typeAuth === 0) {
                if (String(header['simple'] || '') !== simpleAuth)
                    return res.status(401).json(error_res);
            }else{
                if (!header['authorization']|| !await Jwt.check(header['authorization']))
                    return res.status(401).json(error_res);
            }

          next();
        } catch (err) {
            return res.status(500).json(error_res);
        }
    }
}
   
export { Middleware };  