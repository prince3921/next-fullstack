import "next-auth"
import { DefaultSession } from "next-auth";

// modify User and Session

declare module 'next-auth'{
    interface User{
        _id?:string;
        is_validated?:boolean;
        isAcceptingMessages?:boolean;
        username?:string;
        email?:string;
    }
    interface Session{
        user:{
            _id?:string;
            is_validated?:boolean;
            isAcceptingMessages?:boolean;
            username?:string;
            email?:string;
        } & DefaultSession['user']
    }
}


// Alternative way to modyfy Session and token

declare module 'next-auth/jwt'{
    interface JWT{
        _id?:string;
        is_validated?:boolean;
        isAcceptingMessages?:boolean;
        username?:string;
        email?:string;
    }
}