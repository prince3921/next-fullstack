import mongoose from "mongoose";


type dbConnectionObject={
    isConnected?:number
}

const conn:dbConnectionObject={}


export const dbConnect=async():Promise<void>=>{
    
    // check allready connected to db

    if(conn.isConnected){
        console.log("Database Allready Connected");
    }

    try {
        const db=await mongoose.connect(process.env.MONGO_URI!)

        // readyState research on mongoose website
        conn.isConnected=db.connection.readyState


        if (conn.isConnected===1) {
            console.log("Database Connected",conn.isConnected);
        }
        if (conn.isConnected===2) {
            console.log("Database Connection Failed",conn.isConnected);
        }
        if (conn.isConnected===0) {
            console.log("Database DisConnected",conn.isConnected);
        }
        if(conn.isConnected===99){
            console.log("Database uninitlized",conn.isConnected);
        }
    } catch (error:any) {
        console.log("Database connection failed");
        throw new Error(error.message || "Database connection failed")
    }
}