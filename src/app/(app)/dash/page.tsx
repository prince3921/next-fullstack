"use client"
import { Button } from '@/components/ui/button'
import { Message } from '@/models/User'
import { acceptingMessageSchema } from '@/schemas/acceptMessageSchema'
import { ApiResponse } from '@/types/ApiResponse'
import { zodResolver } from '@hookform/resolvers/zod'
import axios, { AxiosError } from 'axios'
import { User } from 'next-auth'
import { useSession } from 'next-auth/react'
import React, { useCallback, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Loader2, RefreshCcw } from 'lucide-react'
import MessageCard from '@/components/MessageCard'
import { useRouter } from 'next/navigation'



function page() {

  const [messages,setMessages]=useState<Message[]>([])
  const[isLoading,setIslloading]=useState(false)
  const[isSwitchLoding,setIsSwitchLoading]=useState(false)
  const router=useRouter()

  const handleDeleteMessage=async(messageId:any)=>{
    setMessages(messages.filter((message)=>(message._id!==messageId)))
  }

  const {data:session}=useSession()

  const form=useForm({
    resolver:zodResolver(acceptingMessageSchema)
  })

  const {register,watch,setValue}=form

  const acceptMessages=watch('acceptMessages')

  console.log("watch",acceptMessages);
  

  const fetchAcceptMessage=useCallback(async()=>{
    setIsSwitchLoading(true)
    try {
     const res= await axios.get("/api/accept-messages")
      setValue("acceptMessages",res.data.isAcceptingMessage)
    } catch (error) {
      const axiosErrors= error as AxiosError<ApiResponse>;
      toast.error(axiosErrors.response?.data.message || "Failed to featch message settings",{position:"bottom-right"})

    }finally{
      setIsSwitchLoading(false)
    }
  },[setValue])



  const fetchMessages=useCallback(async(refresh:boolean=false)=>{
    setIslloading(true)
    setIsSwitchLoading(false)
    try {
     const res= await axios.get<ApiResponse>('/api/get-messages')
     setMessages(res.data.messages || [])

     if (refresh) {
      toast.error("Refreshed messages",{position:"bottom-right",description:"Showing latest messages"})
     }

    } catch (error) {
      const axiosErrors= error as AxiosError<ApiResponse>;
      toast.error(axiosErrors.response?.data.message || "Failed to featch message settings",{position:"bottom-right"})
    }finally{
      setIslloading(false)
    setIsSwitchLoading(false)
    }
  },[setIslloading,setMessages])


  useEffect(()=>{

    if (!session || !session.user) return router.push("/sign-in")
      

    fetchMessages()
    fetchAcceptMessage()

  },[session,setValue,fetchAcceptMessage,fetchMessages])

  // handle switch change

  const handleSwitchChange=async()=>{
    try {
    const res= await axios.post<ApiResponse>("/api/accept-messages",{
      acceptMessages:!acceptMessages
    })

    setValue("acceptMessages",!acceptMessages)
    toast.success(res.data.message,{position:"bottom-right"})

    } catch (error) {
      const axiosErrors= error as AxiosError<ApiResponse>;
      toast.error(axiosErrors.response?.data.message || "Failed to featch message settings",{position:"bottom-right"})
    }
  }

  
      const baseUrl=`${window.location?.protocol}//${window.location.host}`
      
      const profileUrl=`${baseUrl}/u/${session?.user?.email || "sign-in"}`
     

  
  
  // TODO:do more reserch
  

  const copyToCliboard=()=>{
    navigator.clipboard.writeText(profileUrl)
    toast.success("coppie url",{position:"top-center",description:"Profile URL has been copied to clipboard"})
  }



  if (!session || !session.user) router.replace("/sign-in")
  

  //  <p>switch from shadcn</p>
  //     <p>seprater from shadcn</p>
  //     <p>allways consistency</p>
  //     <p>Accept message switch</p>
  //     <p>watch event in react-hook-form</p>
  //     <p>setValue in reac-hook-form</p>
  //     <p></p>

  return (
    <div className=' my-8 mx-4 md:mx-8 lg:mx-auto p-6 bg-white rounded-md w-full max-w-6xl'>
      <h1 className=' text-4xl font-bold mb-4'>User Dashboard</h1>
      <div className=' mb-4'>
        <h2 className='text-lg font-semibold mb-2'>Copy Your Unique Link</h2>
        <div className=' flex justify-between items-center'>
            <input 
              type="text"
              value={profileUrl}
              disabled
              className='' 
            />
            <Button variant={"default"} onClick={copyToCliboard}>Copy</Button>
        </div>
      </div>

      <div className=' flex items-center'>
          <Switch
            className='mr-4 cursor-pointer'
            size='default'
            {...register('acceptMessages')}
            defaultChecked={acceptMessages===false}
            checked={acceptMessages}
            onCheckedChange={handleSwitchChange}
            disabled={isSwitchLoding}
          />
        <span className=''>
           Accept Messages:{acceptMessages ? "On" : "Off"}
        </span>
      </div>

      <Separator className=' mb-3'/>

      <Button
        className=''
        variant={"default"}
        onClick={(e)=>{
          e.preventDefault();
          fetchMessages(true)
        }}
    >
      {isLoading ? (
        <Loader2 className='h-2 w-4 animate-spin'/>
      ) : (
        <RefreshCcw className=' h-4 w-4'/>
      )}
    </Button>

    <div className=' mt-4 grid grid-cols-1 md:grid-cols-2 gap-6'>
      {messages.length > 0 ? (
        messages.map((message,idx)=>(
          <MessageCard
            key={idx}
            message={message}
            onMessageDelete={()=>handleDeleteMessage}
          />
        ))
      ) : (
        <div className='w-full'>
          <p className=' text-4xl bg-slate-900 text-white'>No Message to Display</p>
        </div>
      )}
    </div> 
    </div>
  )
}

export default page