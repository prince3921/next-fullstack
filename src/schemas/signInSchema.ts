import {z} from "zod"

export const signInSchema=z.object({
    email:z.string().email(),
    password:z.string()
})

// .length(3,"Email must be at least 3 charactor")