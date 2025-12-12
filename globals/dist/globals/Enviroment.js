"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PORT_MYSQL = exports.DATABASE_MYSQL = exports.PASSWORD_MYSQL = exports.USER_MYSQL = exports.HOST_MYSQL = exports.SERVER_PORT = void 0;
exports.SERVER_PORT = Number(process.env.PORT) || 3000;
exports.HOST_MYSQL = process.env.DB_HOST || '127.0.0.1';
exports.USER_MYSQL = process.env.DB_USER || 'user';
exports.PASSWORD_MYSQL = process.env.DB_PASS || 'password';
exports.DATABASE_MYSQL = process.env.DB_NAME || 'InventoryDB';
exports.PORT_MYSQL = Number(process.env.DB_PORT) || 3307;
