import { getServerSession,User } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import { dbConnect } from "@/lib/dbConnection";
import UserModel from "@/models/User";
import mongoose from "mongoose";


export async function GET(request:Request){
    await dbConnect()

    const session=await getServerSession(authOptions)
    const user:User= session?.user as User

    if (!session || !session.user) {
        return Response.json({
            message:"Not Authenticated",
            success:false
        },{status:401})
    } 

    // convert to mongo id
    const userId= new mongoose.Types.ObjectId(user._id)

    try {
        const user=await UserModel.aggregate([
            {$match:{id:userId}},
            {$unwind:'$messages'},
            {$sort:{'messages.createdAt':-1}},
            {$group:{_id:'$_id',messages:{$push:'$messages'}}}
        ])

        if (!user || user.length===0) {
            return Response.json({
                message:"User not found",
                success:false
            },{status:401})
        }

        return Response.json({
            message:"All messages comming",
            success:true,
            messages:user[0].messages
        },{status:401})

    } catch (error) {
        console.log("Getting messages in error");
        
        return Response.json({
                message:"Getting messages in error",
                success:false
        },{status:500})
    }
}

