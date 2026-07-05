import { streamText, UIMessage, convertToModelMessages,UIDataTypes } from 'ai';

// import { yourProvider } from "your-custom-provider";
// import {openai} from "@ai-sdk/openai"
import { gateway } from '@ai-sdk/gateway';
import { string, success } from 'zod';

export async function POST(req: Request) {
  try {
    // const { messages }: { messages: UIMessage[] } = await req.json();

    // TODO:"generate a prompt using gpt"

    const prompt="Create a list of three open-ended and engaging questions formatted as a single string. Each question should be saprate by '||'. These question are for an anonymus social messaging platform like Qooh.me "
  
    const result = streamText({
      // model: yourProvider("your-model-id"),
      model:gateway("google/gemini-3.5-flash"),
      prompt:prompt
    });
  
    return Response.json({
      messages:(await result.response)?.messages,
      success:true
    },{status:200}) 

  } catch (error) {
    console.log("suggest messages error");

    return Response.json({
      success:true,
      message:"Suggest messages not found"
    },{status:500})
    
  }
}