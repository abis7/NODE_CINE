export const SERVER_PORT: number = Number(process.env.PORT) || 3000;
export const HOST_MYSQL: string = process.env.DB_HOST || '127.0.0.1';
export const USER_MYSQL: string = process.env.DB_USER || 'user';
export const PASSWORD_MYSQL: string = process.env.DB_PASS || 'password';
export const DATABASE_MYSQL: string = process.env.DB_NAME || 'InventoryDB';
export const PORT_MYSQL: number = Number(process.env.DB_PORT) || 3307;

