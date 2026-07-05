import {email, z} from "zod"


export const usernameSchema=z
    .string()
    .min(2,"Username must be at least 2 chractors")
    .max(200,"Username must be no more than 200 charactors")
    .regex(/^[a-zA-Z0-9_]+$/,"Username must not contain special charactor")
    .trim()


export const signupSchema=z.object({
    username:usernameSchema,
    email:z.string().email({message:"Invalid email address"}),
    password:z.string().min(6,{message:"Password must be atleast 6 charactors"})
})



    