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
        className="flex w-full flex-col space-y-10"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <FormField
          control={form.control}
          name="fullname"
          render={({ field }) => (
            <FormItem className="flex w-full flex-col gap-[20px]">
              <FormLabel className="h6-semibold">
                Fullname <span className="text-primary-500">*</span>
              </FormLabel>
              <FormControl className="mt-3.5">
                <Input
                  disabled={isPending}
                  placeholder="John Doe"
                  className="no-focus body-normal min-h-[66px] rounded-[64.5px] border border-black bg-[#f2f2f2] px-[40px]"
                  {...field}
                />
              </FormControl>
              <FormDescription className="body-medium mt-[-20px] text-black/50">
                Your Fullname
              </FormDescription>
              <FormMessage className="text-red-500" />
            </FormItem>
          )}
        />
        <div className="flex flex-col items-center justify-between gap-x-20 gap-y-10 lg:flex-row">
          <FormField
            control={form.control}
            name="telephone"
            render={({ field }) => (
              <FormItem className="flex w-full flex-col gap-[20px]">
                <FormLabel className="h6-semibold">
                  Telephone <span className="text-primary-500">*</span>
                </FormLabel>
                <FormControl className="mt-3.5">
                  <Input
                    disabled={isPending}
                    placeholder="123-456-789"
                    className="no-focus body-normal min-h-[66px] rounded-[64.5px] border border-black bg-[#f2f2f2] px-[40px]"
                    {...field}
                  />
                </FormControl>
                <FormDescription className="body-medium mt-[-20px] text-black/50">
                  Your Phone-number
                </FormDescription>
                <FormMessage className="text-red-500" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="flex w-full flex-col gap-[20px]">
                <FormLabel className="h6-semibold">
                  Email <span className="text-primary-500">*</span>
                </FormLabel>
                <FormControl className="mt-3.5">
                  <Input
                    disabled={isPending}
                    placeholder="user@website.com"
                    type="email"
                    className="no-focus body-normal min-h-[66px] rounded-[64.5px] border border-black bg-[#f2f2f2] px-[40px]"
                    {...field}
                  />
                </FormControl>
                <FormDescription className="body-medium mt-[-20px] text-black/50">
                  Your Email
                </FormDescription>
                <FormMessage className="text-red-500" />
              </FormItem>
            )}
          />
        </div>

        <div className="flex flex-col gap-[20px] py-10">
          <h3 className="h3-bold text-primary-500">How Can We Help You?</h3>
          <p className="body-normal">
            Feel free to ask a question or simply leave a comment
          </p>
        </div>
        <FormField
          control={form.control}
          name="subject"
          render={({ field }) => (
            <FormItem className="flex w-full flex-col gap-[20px]">
              <FormLabel className="h6-semibold">
                Subject <span className="text-primary-500">*</span>
              </FormLabel>
              <FormControl className="mt-3.5">
                <Input
                  disabled={isPending}
                  placeholder="How can we help you?"
                  className="no-focus body-normal min-h-[66px] rounded-[64.5px] border border-black bg-[#f2f2f2] px-[40px]"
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
            <FormItem className="flex w-full flex-col gap-[20px]">
              <FormLabel className="h6-semibold">
                Comments/Questions <span className="text-primary-500">*</span>
              </FormLabel>
              <FormControl className="mt-3.5">
                <Textarea
                  placeholder="Tell us more"
                  className="no-focus body-normal min-h-[280px] cursor-pointer rounded-[64.5px] border border-black bg-[#f2f2f2] px-[40px] py-[40px] lg:min-h-[400px]"
                  {...field}
                />
                {/* <Input
                  disabled={isPending}
                  placeholder="How can we help you?"
                  className="no-focus body-normal min-h-[66px] border border-black bg-[#f2f2f2] rounded-[64.5px] px-[40px]"
                  {...field}
                /> */}
              </FormControl>
              <FormDescription className="body-medium mt-[-20px] text-black/50">
                You can <span>@mention</span> other users and organizations.
              </FormDescription>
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
