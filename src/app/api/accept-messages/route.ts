import { getServerSession,User } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import { dbConnect } from "@/lib/dbConnection";
import UserModel from "@/models/User";



export async function POST(request:Request){
    await dbConnect()

    const session=await getServerSession(authOptions)
    console.log("session user",session?.user);
    
    const user:User= session?.user as User

    if (!session || !session.user) {
        return Response.json({
            message:"Not Authenticated",
            success:false
        },{status:401})
    }

   const userId= user._id

  const{acceptMessages}= await request.json()

  console.log("acceptMessages",acceptMessages);
  

  try {
   const updatedUser=await UserModel.findByIdAndUpdate(userId,{isAcceptingMessage:acceptMessages},{new:true})

   if (!updatedUser) {
        return Response.json({
        message:"Not Authenticated",
        success:false
        },{status:400})
   }

   return Response.json({
        message:"Message acceptence status updated successfully",
        success:true,
        updatedUser
    },{status:202})
    
  } catch (error:any) {
    console.log("failed to upadte user status accept messages");
    
    return Response.json({
        message:"Not Authenticated",
        success:false
    },{status:500})

  }
}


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
    const userId= user._id
  try {
     const foundUser= await UserModel.findById(userId)
  
     if (!foundUser) {
          return Response.json({
          message:"User not found",
          success:false
          },{status:404})
     }
  
     return Response.json({
          message:"Accepting messages found success",
          isAcceptingMessage:foundUser,
          success:true
      },{status:200})
  } catch (error:any) {
    console.log("Error is getting message scceptance status ");
    
    return Response.json({
        message:"Not Authenticated",
        success:false
    },{status:500})
    
  }

   
}