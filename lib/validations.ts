import * as z from "zod"


export const ContactFormSchema = z.object({
    fullname: z.string().min(1).max(50),
    telephone: z.string().min(1).max(15),
    dob: z.date(),
    email: z.string().email({
        message: "Invalid email address"
    }),
    subject: z.string().min(5, {
        message: "Muse be 5 or more characters long"
    }),
    comments: z.string().min(10),
})