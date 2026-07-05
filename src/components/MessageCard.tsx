"use client"
import React from 'react'

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from './ui/button'
import { Message } from '@/models/User'
import { toast } from 'sonner'
import axios from 'axios'


type MessageCardProps={
    message:Message;
    onMessageDelete:(messageId:string)=> void
}

function MessageCard({message,onMessageDelete}:MessageCardProps) {

    const handleDeleteConform=async()=>{
       const res= await axios.delete(`/api/delete-message/${message._id}`)
       toast.success(res.data.message,{position:"top-center"})
       onMessageDelete(message._id)
    }
    

  return (
    <Card>
    <CardHeader>
        <CardTitle>Card Title</CardTitle>
        {/* dilog box */}
            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button variant="outline">Show Dialog</Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
        This action cannot be undone. This will permanently delete your account
        from our servers.
                        </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleDeleteConform}>Continue</AlertDialogAction>
                </AlertDialogFooter>
                </AlertDialogContent>
        </AlertDialog>
        {/* end dilog box */}
        <CardDescription>Card Description</CardDescription>
    </CardHeader>
    <CardContent>
    </CardContent>
    </Card>
  )
}

export default MessageCard