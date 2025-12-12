export interface IUser {
    id: string;
    nombre: string;
    apellidos: string;
    email: string;
    password: string;
    telefono?: string;
    fecha_registro: Date;
    fecha_ultima_sesion?: Date;
    activo: boolean;
}

