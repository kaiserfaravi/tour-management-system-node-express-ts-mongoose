
import mongoose from "mongoose";
import express from "express"
import {Server} from 'http'
import app from "./app";
import { envVars } from "./app/config/env";


let server: Server;

const startServer=async()=>{
    try {
        
      await mongoose.connect(envVars.DB_URL)
        console.log('Database connected');

       server =  app.listen(envVars.PORT,()=>{
            console.log('app listening succesfully');
        })

        
    } catch (error) {
        console.log(error);
    }
}
startServer()


// handling error
process.on("unhandledRejection",(error)=>{
    console.log('Unhandled rejection detected,server shutting down',error);

    if(server){
        server.close(()=>{
            process.exit(1);
        })
    }
    process.exit(1);
})

process.on("uncaughtException",(error)=>{
    console.log('uncought local rejection detected,server shutting down',error);

    if(server){
        server.close(()=>{
            process.exit(1);
        })
    }
    process.exit(1);
})
process.on("SIGTERM",()=>{
    console.log('Sigterm signal recieved,server shutting down');

    if(server){
        server.close(()=>{
            process.exit(1);
        })
    }
    process.exit(1);
})
process.on("SIGINT",()=>{
    console.log('sigint recieved,server shutting down');

    if(server){
        server.close(()=>{
            process.exit(1);
        })
    }
    process.exit(1);
})

// Promise.reject(new Error("I forget to catch this error"))
// throw new Error('local error')
// signal error

