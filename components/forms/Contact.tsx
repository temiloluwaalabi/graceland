"use client";

import { ContactFormSchema } from "@/lib/validations";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { Input } from "../ui/input";

const ContactForm = () => {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | undefined>("");
  const [success, setSuccess] = useState<string | undefined>("");
  // Define your form
  const form = useForm<z.infer<typeof ContactFormSchema>>({
    resolver: zodResolver(ContactFormSchema),
    defaultValues: {
      fullname: "",
      telephone: "",
      dob: new Date(),
      email: "",
      subject: "",
      comments: "",
    },
  });

  // Define a submit handler
  const onSubmit = (values: z.infer<typeof ContactFormSchema>) => {
    setError("");
    setSuccess("");
    console.log(values);
  };
  return (
    <Form {...form}>
      <form
        className="flex w-full flex-col space-y-4"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <FormField
          control={form.control}
          name="fullname"
          render={({ field }) => (
            <FormItem className="flex w-full flex-col">
              <FormLabel>
                Fullname <span className="text-primary-500">*</span>
              </FormLabel>
              <FormControl className="mt-3.5">
                <Input
                  disabled={isPending}
                  placeholder="John Doe"
                  className="no-focus body-normal min-h-[56px] border"
                  {...field}
                />
              </FormControl>
              <FormDescription className="body-medium nt-2.5 text-white/50">
                Your Fullname
              </FormDescription>
              <FormMessage className="text-red-500" />
            </FormItem>
          )}
        />
      </form>
    </Form>
  );
};

export default ContactForm;
