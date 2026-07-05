"use client"
import { verifySchema } from '@/schemas/verifySchema'
import { useParams, useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { useForm,Controller } from 'react-hook-form'
import { toast } from 'sonner'
import * as z from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import axios,{AxiosError} from 'axios'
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

    const router=useRouter()
    const {username}= useParams<{username:string}>()
    const[issubmitting ,setIssubmitting]=useState(false)

    const form=useForm<z.infer<typeof verifySchema>>({
        resolver:zodResolver(verifySchema)
    })

    const onSubmit=async(data:z.infer<typeof verifySchema>)=>{
        setIssubmitting(true)
        try {
           const res = await axios.post("/api/verify-code",{username:username,code:data.code})

           toast.success("Success",{position:"top-center",description:res.data?.message})
           router.replace("/sign-in")
        } catch (error) {
            console.log("Error in verify-code of user");
            const axiosError=error as AxiosError<ApiResponse>;
            let errorMessageAxios= axiosError.response?.data.message
            toast.error(errorMessageAxios,{description:errorMessageAxios,position:"bottom-right"})
            setIssubmitting(false)
        }
    }

  return (
    <div className=" flex justify-center items-center min-h-screen bg-gray-900">
        <div className=" w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-lg shadow-amber-100">
            <div className="text-center">
          <h1 className=" text-4xl font-extrabold tracking-tight lg:text-5xl mb-6">
            Verify Your Account
          </h1>
          <p className=" mb-4">Enter the verification code sent to your email</p>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className=" flex flex-col gap-2 items-center">
            <FieldGroup>  
              <Controller
                name="code"
                control={form.control}
                render={({field,fieldState})=>(
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="code">
                      Verification Code
                    </FieldLabel>
                  <Input
                    {...field}
                    id="code"
                    aria-invalid={fieldState.invalid}
                    placeholder="Please enter code"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                  </Field>
                )}
              />
            </FieldGroup>
            <Button variant="default" size="lg" type="submit" className="inline cursor-pointer mt-2 hover:bg-slate-700" disabled={issubmitting}>
              {issubmitting ? <>
                <Loader2 className=" mr-2 h-4 w-4 animate-spin"/> please wait
              </> : "Verify"}
            </Button>
        </form>
        </div>
    </div>
  )
}

export default page