import {NextAuthOptions} from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import UserModel from "@/models/User"
import bcrypt from "bcryptjs"
import { dbConnect } from "@/lib/dbConnection"



export const authOptions:NextAuthOptions={
    providers:[
        CredentialsProvider({
            name: 'Credentials',
            // You can pass any HTML attribute to the <input> tag through the object.
            credentials: {
                email: { label: "Email", type: "email", placeholder: "please enter your email" },
                password: { label: "Password", type: "password", placeholder: "please enter your password" }
            },
            async authorize(credentials:any, req:any):Promise<any> {
               // access
               // credentials.identifier.email
               
                // db connect

                await dbConnect()

                // take try catch

                try {

                    // find user by email or username

                    console.log("email check to access::",credentials.email);
                    // wrong console.log("email with check(identifire) ::",credentials.identifier.email);
                    
                    

                    const user= await UserModel.findOne({
                        $or:[
                            {email:credentials.email},
                            //{username:credentials.identifier.username}
                        ]
                    })

                    if (!user) {
                        throw new Error("No user found with this email")
                    }

                    // if user.isValidated is true then through error

                    // compare password

                   const isPasswordCorrect= await bcrypt.compare(credentials.password,user.password)

                   if (!isPasswordCorrect) {
                        throw new Error("Incorrect Password")
                   }

                   return user
                    
                } catch (error:any) {
                    throw new Error("authorized in error")
                }
                
                
            },
             
        })
    ],
    pages:{
        signIn:'/sign-in'
        // cooked up sign-in page
    },
    session:{
        strategy:"jwt"
    },
    secret:process.env.NEXTAUTH_SECRET,
    callbacks:{
       async session({session,token}:any){
            if (token) {
                // token maked powerfull
                session._id=token._id?.toString(),
                session.is_validated=token.isVerified,
                session.isAcceptingMessages=token.isAcceptingMessages,
                session.username=token.username,
                session.email=token.email
            }
            return session
       },
       async jwt({token,user}:any) {

            if (user) {
                // makeed powerfull token
                token._id=user._id?.toString(),
                token.is_validated=user.isVerified,
                token.isAcceptingMessages=user.isAcceptingMessages,
                token.username=user.username,
                token.email=user.email
            }
           return token
       },
    }

}