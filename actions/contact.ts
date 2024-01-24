"use server"

import * as z from "zod"
import { ContactFormSchema } from "@/lib/validations"


export const Contact = async(values: z.infer<typeof ContactFormSchema>) => {
    const validatedFields = ContactFormSchema.safeParse(values);
    console.log(values)


    if(!validatedFields.success){
        return{
            error: "Invalid Fields"
        }
    }

    return{
        success: "Email Sent"
    }
}