import { dbConnect } from "@/lib/dbConnection";
import UserModel from "@/models/User";

export async function POST(request:Request){
    await dbConnect()

    try {
      const {username,code}= await request.json()

     const decodedUsername= decodeURIComponent(username)

     // find 
    const user=await UserModel.findOne({username:decodedUsername})

    if (!user) {
        return Response.json({
            message:"User not Found",
            success:false
        },{status:500})
    }

  const isCodeValid= user.verifyCode===code
  const isCodeNotExpiry=new Date(user.verifyCodeExpiry) > new Date()

  if (isCodeValid && isCodeNotExpiry) {
    user.isValidated=true
    await user.save()

    return Response.json({
        message:"Account Verifyed Success",
        success:true
        },{status:200})
  }else if (!isCodeNotExpiry){
       return Response.json({
            message:"Verification code has expired please signup again to get a new code ",
            success:false
        },{status:400})
  }else{
    return Response.json({
        message:"Incorrect verification Code",
        success:false
    },{status:400})
  }



    } catch (error) {
        console.log("Error checking verify-code in",error)
        return Response.json({
            message:"Error checking verify-code",
            success:false
        },{status:500})
    }
}