import express from "express";
import http from "http";
import { SERVER_PORT } from "../../Environment";

export default class ServerConfig{
    private static _instance: ServerConfig;
    public app: express.Application;
    public port: number;
    public httpServer: http.Server;

    private constructor(){
        this.app= express();
        this.port= SERVER_PORT;
        this.httpServer= new http.Server(this.app);
    }

    public static get instance(){
        return this._instance || (this._instance = new this());
    }

    start(callback: any){
        this.httpServer.listen(this.port, callback)
    }
}