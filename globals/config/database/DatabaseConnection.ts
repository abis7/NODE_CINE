import mysql, { Connection } from 'mysql2/promise';
import { hostname } from 'os';
import { DATABASE_MYSQL, HOST_MYSQL, PASSWORD_MYSQL, PORT_MYSQL, USER_MYSQL } from '../../Environment';

const dbConfig = {
    host: HOST_MYSQL,
    user: USER_MYSQL,
    password: PASSWORD_MYSQL,
    database: DATABASE_MYSQL,
    port: PORT_MYSQL
}

const connect = async (): Promise<Connection> => {
   try{
         const connection = await mysql.createConnection(dbConfig);
         return connection;
   }catch(error){
        throw new Error(`Database connection failed: ${error}`);
   }
};

export { connect };