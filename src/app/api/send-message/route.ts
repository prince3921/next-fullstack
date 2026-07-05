import { getServerSession,User } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import { dbConnect } from "@/lib/dbConnection";
import UserModel,{Message} from "@/models/User";


export async function POST(request:Request){
    await dbConnect()

   const{email,content}= await request.json()

   try {
   const user= await UserModel.findOne(email)

   if (!user) {
    return Response.json({
            message:"User not found",
            success:false
    },{status:404})
   }

   // is user accepting the messages

   if (!user.isAcceptingMessage) {
        return Response.json({
            message:"User is not accepting messages",
            success:false
    },{status:404})
   }

   const newmessage={content,createdAt:new Date()}

   user.messages.push(newmessage as Message)

   await user.save()

   return Response.json({
            message:"Message sent successfully",
            success:true
    },{status:201})

   } catch (error:any) {
    console.log("Unexpected error occured:::",error);
    
    return Response.json({
            message:"Internal server error in Messages",
            success:false
    },{status:500})
   }
}

