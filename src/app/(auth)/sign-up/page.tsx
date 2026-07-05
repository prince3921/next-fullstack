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
import { signupSchema } from "@/schemas/signUpSchema"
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




function page() {

  const[username,setUsername]=useState("")
  const[usernameMessage,setUsernameMessage]=useState("")
  const[isCheckingUsername,setIsCheckingUsername]=useState(false)
  const[isSubmitting,setIssubmitting]=useState(false)
  const[isStatusUsername,setIsStatusUsername]=useState<string | boolean>("")


  const debounced = useDebounceCallback(setUsername,1000);

  //  toast.success("hello",{position:"bottom-right"})

  const form=useForm<z.infer<typeof signupSchema>>({
    resolver:zodResolver(signupSchema),
    defaultValues:{
      username:"",
      email:"",
      password:""
    }
  })

      console.log("Debounced value::",debounced);
      console.log("Username::",username);

  useEffect(()=>{
    const checkUsernameUnique=async()=>{

      if (username) {
        setIsCheckingUsername(true)
        setUsernameMessage("")
        try {
         const res= await axios.get(`/api/check-username-unique?username=${username}`)
         if (res.data) {
          console.log(res);
          
          setUsernameMessage(res.data.message)
          let status=res.status
          console.log(res.status);
          
          setIsStatusUsername(res.data.success)
         }
         
        } catch (error) {
          const axiosError=error as AxiosError<ApiResponse>;
          setUsernameMessage(
            axiosError.response?.data.message || "Error checking username"
          )
        }finally{
          setIsCheckingUsername(false)
        }
      }
    }

    checkUsernameUnique()
  },[username])


  const router=useRouter()

  const onSubmit=async(data:z.infer<typeof signupSchema>)=>{
    setIssubmitting(true)

    try {
      const res=await axios.post('/api/sign-up',data)
      if (res.data) {
        const message=res.data?.message || ""
        toast.success(message,{description:res.data?.message,position:"bottom-right"})
        router.replace(`verify/${username}`)
        setIssubmitting(false)
      }
      
    } catch (error) {
        console.log("Error in Sign-up of user");
        const axiosError=error as AxiosError<ApiResponse>;
        let errorMessageAxios= axiosError.response?.data.message
        toast.error(errorMessageAxios,{description:errorMessageAxios,position:"bottom-right"})
        setIssubmitting(false)
    }
  }

  return (
    <div className=" flex justify-center items-center min-h-screen bg-gray-800">
      <div className=" w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-lg shadow-amber-100">
        <div className="text-center">
          <h1 className=" text-4xl font-extrabold tracking-tight lg:text-5xl mb-6">
            Join Mystery message
          </h1>
          <p className=" mb-4">Signup to start anonymus advanture</p>
        </div>
        <form onSubmit={form.handleSubmit(onSubmit)} className=" flex flex-col gap-2 items-center">
            <FieldGroup>
              <Controller
                name="username"
                control={form.control}
                render={({field,fieldState})=>(
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="username">
                      Username
                    </FieldLabel>
                  <Input
                    {...field}
                    onChange={(e)=>{
                      field.onChange(e)
                      debounced(e.target.value)
                    }}
                    id="username"
                    aria-invalid={fieldState.invalid}
                    placeholder="Please enter username"
                    autoComplete="off"
                  />
                  {isCheckingUsername && <Loader2 className=" animate-spin"/>}
                  <p className={`text-sm ${isStatusUsername===true ? "text-green-500" : "text-red-500"}`}>{isStatusUsername===true && "username is unique"} {isStatusUsername==="" && ""}  {isStatusUsername===false && "username allready exist"}</p>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                  </Field>
                )}
              />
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
              {isSubmitting ? <>
                <Loader2 className=" mr-2 h-4 w-4 animate-spin"/> please wait
              </> : "Signup"}
            </Button>
        </form>

        <div className=" w-full flex justify-center items-center gap-2 shadow-2xl bg-blend-darken">
          <p>You have allready account then go to </p>
          <Link className="text-blue-700" href={"/sign-in"}>sign-in</Link>
        </div>
      </div>

      
      
    </div>
  )
}

export default page