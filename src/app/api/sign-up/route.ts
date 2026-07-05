import {NextRequest,NextResponse} from "next/server"
import {dbConnect} from "@/lib/dbConnection"
import UserModel from "@/models/User"
import bcrypt from "bcryptjs"


export async function POST(request:NextRequest){

    await dbConnect()

   try {
     // handle comming data
     const body = await request.json()
     const {username,email,password}=body
 
     // console.log({username,email,password});
 
     const user= await UserModel.findOne({email})
     // user exist
     if (user) {
         return NextResponse.json({"message":"User Allready exist"},{status:402,statusText:"success"})
         // if (user.isValidated) {
         //     return
         // }else{
 
         //     // send mail and take email,otp 
         // }
     }else{
 
         // user not exist
 
         // hash password
 
        const hashedPassword= await bcrypt.hash(password,10)
 
        const user= await new UserModel({
            username,
            email,
            password:hashedPassword
        })
 
      await user.save()
 
      return NextResponse.json({"message":"signup success"},{status:201,statusText:"success"})
 
     }
 
   } catch (error:any) {
    console.log("User creating Error");
    
    return Response.json({
        success:false,
        message:"User creating error"
    },{status:500})
   }
    // user exist
        // user.isVerified
            // isVerified false
            // is Varified true
    // user not exist then create new user
    // hash password



}