"use client"

import { Button } from "react-email";
import {resend} from "@/lib/sendEmail"

export default function Email({email,code}:any) {
    const { data } = await resend.emails.send({
        from: 'you@example.com',
        to: 'user@gmail.com',
        replyTo: 'you@example.com',
        subject: 'hello world',
        react: 
    });

  return (
    <Button href="https://example.com" style={{ color: "#61dafb" }}>
      Click me
    </Button>
  );
};