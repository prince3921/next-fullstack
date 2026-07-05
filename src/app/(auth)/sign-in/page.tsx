'use client'
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm,Controller } from "react-hook-form"
import * as z from "zod"
import React, { useEffect, useState } from 'react'
import Link from "next/link"
import axios,{AxiosError} from "axios"
import {useDebounceValue,useDebounceCallback} from 'usehooks-ts'
import { toast,Toaster,ToasterProps } from "sonner"
import { useRouter } from "next/navigation"
import { signInSchema } from "@/schemas/signInSchema"
import { ApiResponse } from "@/types/ApiResponse"

// components
import {Input} from "@/components/ui/input"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldTitle,
  FieldLabel,
  FieldGroup
} from "@/components/ui/field"
import {Button,buttonVariants} from "@/components/ui/button"
import { Loader2 } from "lucide-react"
import { signIn, useSession } from "next-auth/react"
import {User} from "next-auth"





function page() {

  //  const{data:session,status} = useSession()
  //   // user session take data
  //   const user:User=session?.user as User

  const router=useRouter()
  const[isSubmitting,setIssubmitting]=useState(false)

  //  toast.success("hello",{position:"bottom-right"})

  const form=useForm<z.infer<typeof signInSchema>>({
    resolver:zodResolver(signInSchema),
    defaultValues:{
      email:"",
      password:""
    }
  })


  

  const onSubmit=async(data:z.infer<typeof signInSchema>)=>{

    setIssubmitting(true)

   try { 
     const result= await signIn("credentials",{
       redirect:false,
       email:data.email,
       password:data.password
     })
 
     console.log("Login response data::",result);
 
     // if (result?.error) {
     //   toast.error("Login Failed",{position:"top-center",description:"Incorrect email or password"})
     //   return
     // }
 
     if (result?.ok===false) {
       toast.error("Login Failed",{position:"top-center",description:"Incorrect email or password"})
       setIssubmitting(false)
       return
     }
 
    
       // router.push("/dashboard")
      console.log("result",result?.url);
      
      if (result?.url){
        router.replace("/dash")
      } 
      //console.log("router data redirecting::",router);
      //console.log("window href::",window.location.href);
      
     
    } catch (error:any) {
      console.log("Login Failed::",error);
      toast.error("Login Failed",{position:"top-center"})
   }finally{
    setIssubmitting(false)
   }  
  }

  return (
    <div className=" flex justify-center items-center min-h-screen bg-gray-900">
      <div className=" w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-lg shadow-amber-100">
        <div className="text-center">
          <h1 className=" text-4xl font-extrabold tracking-tight lg:text-5xl mb-6">
            Join Mystery message
          </h1>
          <p className=" mb-4">Signin to start anonymus advanture</p>
        </div>
        <form onSubmit={form.handleSubmit(onSubmit)} className=" flex flex-col gap-2 items-center">
            <FieldGroup>
              <Controller
                name="email"
                control={form.control}
                render={({field,fieldState})=>(
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="email">
                      Email
                    </FieldLabel>
                  <Input
                    {...field}
                    id="email"
                    aria-invalid={fieldState.invalid}
                    placeholder="Please enter email"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                  </Field>
                )}
              />
            <Controller
                name="password"
                control={form.control}
                render={({field,fieldState})=>(
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="password">
                      Password
                    </FieldLabel>
                  <Input
                    {...field}
                    id="password"
                    aria-invalid={fieldState.invalid}
                    placeholder="Please enter password"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                  </Field>
                )}
              />

            </FieldGroup>
            <Button variant="default" size="lg" type="submit" className="inline cursor-pointer mt-2" disabled={isSubmitting}>
              {isSubmitting ? (<>
              <div className=" flex flex-col justify-center items-center">
                <Loader2 className=" mr-2 h-4 w-4 animate-spin"/> please wait
                <p>please wait...</p>
              </div>
                 
              </>) : ("Signin")}
            </Button>
        </form>

        <div className=" w-full flex justify-center items-center gap-2 shadow-2xl bg-blend-darken">
          <p>You have don't have account then go to </p>
          <Link className="text-blue-700" href={"/sign-up"}>signup</Link>
        </div>
      </div>

      {/* <div className="mt-2">
          {session ? <Link href={"/dashboard"} className=" text-white">dashboard</Link> : ""}
      </div> */}

      
      
    </div>
  )
}

export default page