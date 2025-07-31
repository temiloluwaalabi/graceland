"use client";
import { ContactFormSchema } from "@/lib/validations";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { format } from "date-fns";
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
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "../ui/calendar";
import { Textarea } from "../ui/textarea";
import { Contact } from "@/actions/contact";
import { useToast } from "../ui/use-toast";

const ContactForm = () => {
  const [isPending, startTransition] = useTransition();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | undefined>("");
  const [success, setSuccess] = useState<string | undefined>("");

  const { toast } = useToast();
  // Define your form
  const form = useForm<z.infer<typeof ContactFormSchema>>({
    resolver: zodResolver(ContactFormSchema),
    defaultValues: {
      fullname: "",
      telephone: "",
      email: "",
      subject: "",
      comments: "",
    },
  });

  // Define a submit handler
  const onSubmit = (values: z.infer<typeof ContactFormSchema>) => {
    setLoading(true);
    setError("");
    setSuccess("");
    startTransition(() => {
      Contact(values).then((data) => {
        setError(data.error);
        setSuccess(data.success);
        if (data?.error) {
          toast({
            title: "Email not sent!",
            description: "There is a problem with your request",
            variant: "destructive",
          });
        }
        if (data?.success) {
          toast({
            title: "Email sent!",
            description: "successful",
            variant: "success",
          });
        }
        console.log(data);
      });
      setLoading(false);
      form.reset();
    });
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
            <FormItem className="flex w-full flex-col gap-2">
              <FormLabel className="body-normal text-primary-500">
                Your Name <span className="text-primary-500">*</span>
              </FormLabel>
              <FormControl className="">
                <Input
                  disabled={isPending}
                  placeholder="Enter your name"
                  className="no-focus body-normal min-h-[66px] rounded-[13px] border border-[#e2e2e2] bg-white p-8"
                  {...field}
                />
              </FormControl>

              <FormMessage className="text-red-500" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem className="flex w-full flex-col gap-2">
              <FormLabel className="body-normal text-primary-500">
                Your Email <span className="text-primary-500">*</span>
              </FormLabel>
              <FormControl className="">
                <Input
                  disabled={isPending}
                  placeholder="user@website.com"
                  type="email"
                  className="no-focus body-normal min-h-[66px] rounded-[13px] border border-[#e2e2e2] bg-white p-8"
                  {...field}
                />
              </FormControl>
              <FormMessage className="text-red-500" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="comments"
          render={({ field }) => (
            <FormItem className="flex w-full flex-col gap-2">
              <FormLabel className="body-normal text-primary-500">
                Your Message <span className="text-primary-500">*</span>
              </FormLabel>
              <FormControl className="">
                <Textarea
                  placeholder="Enter your message"
                  className="no-focus body-normal h-[215px] cursor-pointer rounded-[13px] border border-[#e2e2e2] bg-white p-8"
                  {...field}
                />
              </FormControl>

              <FormMessage className="text-red-500" />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          disabled={loading}
          className="bg-primary-500 btn-medium mmd:px-[36px] mmd:py-[20px] flex w-fit items-center justify-center gap-[18px] rounded-[200px] px-[16.357px] py-[9.087px] text-white"
        >
          Send Message
        </Button>
      </form>
    </Form>
  );
};

export default ContactForm;
