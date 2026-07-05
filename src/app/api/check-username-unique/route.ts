import { dbConnect } from "@/lib/dbConnection";
import UserModel from "@/models/User";
import {z} from "zod"
import {usernameSchema} from "@/schemas/signUpSchema"

const usernameQuerySchema=z.object({
    username:usernameSchema
})


export async function GET(request:Request){

    // this code not next js automatic handle 
    // if (request.method!=='GET') {

    //     console.log("Recieve request with methods",request.method)

    //     return Response.json({
    //         message:"method not allowed",
    //         success:false
    //     },{status:405})
    // }

    await dbConnect()

    // demo url in query
    // http://localhost:3000/api/cuu?username=hello?phone=23324

    try {
        const{searchParams}=new URL(request.url)
        const queryParam={
            username:searchParams.get("username")
        }

        // validate with zod

        const result=usernameQuerySchema.safeParse(queryParam)

        //   console.log("zod username check",result);
      

        if (!result.success) {
                const usernameError=result.error.format().username?._errors || []
                return Response.json({
                    message:usernameError?.length > 0 ? usernameError.join(', ') : "Invalid query parameters",
                    success:false
                },{status:400})
        }

        const {username} =result.data

    //   console.log("query data show",result.data)

        const existingUser= await UserModel.findOne({username,isValidated:true})

    //  console.log("Existing user",existingUser);
     
      // user name exist and validate then 
        if (existingUser) {
            return Response.json({
                message:"username allready taken",
                success:false
            },{status:400})
        }

    // user name not exist and not validate then username unique
        return Response.json({
            message:"username unique",
            success:true
        },{status:200})
    
    } catch (error) {
        console.log("Error checking username",error)
        return Response.json({
            message:"Error checking username",
            success:false
        },{status:500})
    }
}