"use server";

import * as z from "zod";
import { ContactFormSchema } from "@/lib/validations";
import nodemailer from "nodemailer";
// import handlebars from "handlebars";
// import fs from "fs";
// import path from "path";

export const Contact = async (values: z.infer<typeof ContactFormSchema>) => {
  // const adminTemplatePath = path.join(
  //   process.cwd(),
  //   "app/templates/admin-template.hbs"
  // );
  // const userTemplatePath = path.join(
  //   process.cwd(),
  //   "app/templates/user-template.hbs"
  // );
  // const adminTemplate = fs.readFileSync(adminTemplatePath, "utf-8");
  // const userTemplate = fs.readFileSync(userTemplatePath, "utf-8");
  const validatedFields = ContactFormSchema.safeParse(values);
  if (!validatedFields.success) {
    return {
      error: "Invalid Fields",
    };
  }
  const { fullname, telephone, dob, comments, email, subject } = values;
  const formattedDateOfBirth = new Date(values.dob).toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    }
  );

  const transporter = nodemailer.createTransport({
    host: "mail.gracelandpsychiatry.com", //I needed to add this directly as it wasn't being read correctly from the env for a reason idk.
    port: Number(process.env.EMAIL_PORT),
    secure: true,
    auth: {
      user: process.env.GMAIL_EMAIL_ADDRESS,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });

  // //compile email templates
  // const compiledAdminTemplate = handlebars.compile(adminTemplate);
  // const compliedUserTemplate = handlebars.compile(userTemplate);

  //define email options

  const adminMailOptions = {
    from: process.env.GMAIL_EMAIL_ADDRESS,
    to: process.env.GMAIL_ADMIN_EMAIL_ADDRESS,
    subject: "New Contact Form Submission",
    html: `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #f0f8ff; padding: 20px;">
    <h2>Contact Form Submission</h2>
    <p><strong>Fullname:</strong> ${fullname}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Subject:</strong> ${subject}</p>
    <p><strong>Telephone:</strong> ${telephone}</p>
    <p><strong>Booking Date:</strong> ${formattedDateOfBirth}</p>
    <p><strong>Comments:</strong> ${comments}</p>
  </div>
    `,
  };

  transporter.verify(function (error: any, success: any) {
    if (error) {
      console.log(error);
    } else {
      console.log("Server is ready to take your message");
    }
  });
  const userMailOptions = {
    from: process.env.GMAIL_EMAIL_ADDRESS,
    to: email,
    subject: "Thank you for contacting us",
    html: `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #d4edda; padding: 20px;">
      <h2>Thank you for contacting us</h2>
      <p><strong>Fullname:</strong> ${fullname}</p>
      <p><strong>Subject:</strong> ${subject}</p>
      <p><strong>Booking Date:</strong> ${formattedDateOfBirth}</p>
      <p><strong>Comments:</strong> ${comments}</p>
    </div>
  `,
  };
  try {
    await transporter.sendMail(adminMailOptions);
    await transporter.sendMail(userMailOptions);
    return {
      success: "Email Sent",
    };
  } catch (error) {
    console.error(error);
    return {
      error: "Email not sent",
    };
  }
};
