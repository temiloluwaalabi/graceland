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
  const [loadind, setLoadind] = useState<boolean>(false);
  const [error, setError] = useState<string | undefined>("");
  const [success, setSuccess] = useState<string | undefined>("");

  const { toast } = useToast();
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
    setLoadind(true);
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
      setLoadind(false);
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
                  className="no-focus body-normal min-h-[66px] border border-black bg-[#f2f2f2] rounded-[64.5px] px-[40px]"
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
        <div className="flex flex-col lg:flex-row justify-between items-center gap-x-20 gap-y-10">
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
                    className="no-focus body-normal min-h-[66px] border border-black bg-[#f2f2f2] rounded-[64.5px] px-[40px]"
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
            name="dob"
            render={({ field }) => (
              <FormItem className="flex w-full flex-col gap-[20px]">
                <FormLabel className="h6-semibold">
                  Meeting Date <span className="text-primary-500">*</span>
                </FormLabel>
                <FormControl className="mt-3.5">
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full pl-3 text-left no-focus body-normal min-h-[66px] border border-black cursor-pointer bg-[#f2f2f2] rounded-[64.5px] px-[40px]",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value ? (
                            format(field.value, "PPP")
                          ) : (
                            <span>Pick a date</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) =>
                          date > new Date() || date < new Date("1900-01-01")
                        }
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>

                  {/* <Input
                    disabled={isPending}
                    type="date"
                    className="no-focus body-normal min-h-[66px] border border-black cursor-pointer bg-[#f2f2f2] rounded-[64.5px] px-[40px]"
                    {...field}
                  /> */}
                </FormControl>
                <FormDescription className="body-medium mt-[-20px] text-black/50">
                  Your date of birth is used to calculate your age.
                </FormDescription>
                <FormMessage className="text-red-500" />
              </FormItem>
            )}
          />
        </div>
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
                  className="no-focus body-normal min-h-[66px] border border-black bg-[#f2f2f2] rounded-[64.5px] px-[40px]"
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
                  className="no-focus body-normal min-h-[66px] border border-black bg-[#f2f2f2] rounded-[64.5px] px-[40px]"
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
                  className="no-focus body-normal min-h-[280px] lg:min-h-[400px] border border-black cursor-pointer py-[40px] bg-[#f2f2f2] rounded-[64.5px] px-[40px]"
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
          disabled={loadind}
          className="bg-primary-500 w-fit text-white btn-medium flex items-center justify-center gap-[18px] px-[16.357px] mmd:px-[36px] py-[9.087px] mmd:py-[20px] rounded-[200px]"
        >
          Send Message
        </Button>
      </form>
    </Form>
  );
};

export default ContactForm;
