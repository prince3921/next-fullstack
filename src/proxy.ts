import { NextResponse,NextRequest } from "next/server";

// NextAuth
export {default} from "next-auth/middleware"
import {getToken} from "next-auth/jwt"



export  async function proxy(request:NextRequest){

    const token=await getToken({req:request})

    // current url
    const url=request.nextUrl

    if (token && (
        url.pathname.startsWith("/sign-in") ||
        url.pathname.startsWith("/sign-up") ||
        url.pathname.startsWith("/verify") ||
        url.pathname.startsWith("/")
    )) {
       return NextResponse.redirect(new URL("/dash",request.url)) 
    }

       
    if (!token && url.pathname.startsWith("/dashboard")) {
        return NextResponse.redirect(new URL("/sign-in",request.url))
    }
    return NextResponse.next()
}

// match path
export const config={
    matcher:[
        '/sign-in',
        '/sign-up',
        '/',
        '/dashboard/:path*',
        '/verify/:path*'
    ]
}