"use client";
import { motion } from "framer-motion";
import { Mail, Map, Phone, Printer } from "lucide-react";
import Image from "next/image";

import ContactForm from "@/components/forms/Contact";
import MaxWidthContainer from "@/components/layout/max-width-container";
import Navbar from "@/components/shared/navbar/Navbar";
import Newsletter from "@/components/shared/Newsletter";
import { Separator } from "@/components/ui/separator";
import { delayedFadeInUp, fadeInUp } from "@/lib/animations/variants";
const ContactPage = () => {
  const texas = [
    "11212 State Hwy 151, Plaza 2, Suite 120, San Antonio, TX 78251",
    "2411 NE Loop 410, Suite 114, San Antonio, TX 78217",
    "790 Generations Drive, Suite 210, New Braunfels, TX 78130",
    "Opening Hours | 7am - 6pm | Mon - Fri",
  ];
  const missouri = [
    "619 N Providence Road, Columbia, MO 65203",
    "Opening Hours | 7am - 6pm | Mon - Fri",
  ];
  return (
    <main className="space-y-10 bg-white py-4">
      <Navbar transparent={false} />
      <section className="mmd:mx-8 mx-0 mt-4 lg:mx-10">
        <section className="mmd:rounded-[20px] relative flex h-[300px] w-full flex-col items-center justify-center overflow-hidden bg-black/45 px-[20px] py-[60px] sm:h-[350px] sm:rounded-[25px] sm:px-[30px] sm:py-[80px] md:h-[400px] md:rounded-[30px] md:px-[40px] md:py-[100px] lg:h-[480px] lg:rounded-[40px] lg:py-[150px] lg:pr-[53px] lg:pl-[129px]">
          <div className="absolute top-0 left-0 z-10 h-full w-full bg-black/45" />
          <div className="absolute bottom-0 left-0 z-0 flex h-[400px] w-full items-center justify-end overflow-hidden sm:h-[450px] md:h-[500px] lg:h-[600px] xl:h-full">
            <Image
              fill
              src="https://res.cloudinary.com/davidleo/image/upload/v1753771560/graceland/947e96ceefa1fbdcbb1dff8a282a716f4bd0f70b_ys6b4t.png"
              priority
              alt="hero image"
              quality={100}
              className="h-auto w-auto object-cover object-top"
            />
          </div>
          <div className="z-30 mt-2 flex w-full flex-col items-center justify-center gap-[10px] text-white sm:mt-3 sm:gap-[12px] md:mt-6 md:gap-[15px] lg:mt-3 lg:flex-row lg:items-center lg:justify-between lg:gap-[15px] xl:mt-10 xl:gap-[20px]">
            <motion.h1
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="h1-bold text-center text-[28px] leading-tight sm:text-[36px] md:text-[44px] lg:text-left lg:text-[52px] xl:text-[60px]"
            >
              Contact Us
            </motion.h1>
            <motion.p
              variants={delayedFadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="body-normal max-w-[90%] text-center text-sm sm:max-w-[400px] sm:text-base md:max-w-[500px] lg:max-w-[535px] lg:text-left"
            >
              Your bridge to compassionate mental health care
            </motion.p>
          </div>
        </section>
      </section>

      <MaxWidthContainer>
        <div className="grid grid-cols-1 items-center justify-center gap-[20px] sm:gap-[25px] md:gap-[30px] lg:grid-cols-2 lg:gap-[36px]">
          {" "}
          <div className="space-y-6">
            <h2 className="h3-bold max-w-[533px] text-[#222]">
              We&apos;d Love to Hear From You
            </h2>
            <div className="flex items-start gap-2">
              <div className="bg-primary-500 flex size-[45px] items-center justify-center rounded-full">
                <Phone className="text-white" />
              </div>
              <div>
                <h4 className="body-medium text-[#222]">Phone Number</h4>
                <div className="flex flex-col text-base font-light text-[#909090]">
                  <span>210-868-5801</span>
                  <span>573-606-8644</span>
                </div>
              </div>
            </div>
            <Separator />
            <div className="flex items-start gap-2">
              <div className="bg-primary-500 flex size-[45px] items-center justify-center rounded-full">
                <Printer className="text-white" />
              </div>
              <div>
                <h4 className="body-medium text-[#222]">Fax</h4>
                <div className="text-base font-light text-[#909090]">
                  <span>726-201-1558</span>
                </div>
              </div>
            </div>
            <Separator />

            <div className="flex items-start gap-2">
              <div className="bg-primary-500 flex size-[45px] items-center justify-center rounded-full">
                <Mail className="text-white" />
              </div>
              <div>
                <h4 className="body-medium text-[#222]">Email</h4>
                <div className="text-base font-light text-[#909090]">
                  <span>contact@gracelandpsychiatry.com</span>
                </div>
              </div>
            </div>
            <Separator />

            <div className="flex items-start gap-2">
              <div className="bg-primary-500 flex size-[45px] items-center justify-center rounded-full">
                <Map className="text-white" />
              </div>
              <div>
                <h4 className="body-medium text-[#222]">Texas Address</h4>
                {texas.map((tr) => (
                  <div key={tr} className="text-base font-light text-[#909090]">
                    <span>{tr}</span>
                  </div>
                ))}
              </div>
            </div>
            <Separator />

            <div className="flex items-start gap-2">
              <div className="bg-primary-500 flex size-[45px] items-center justify-center rounded-full">
                <Map className="text-white" />
              </div>
              <div>
                <h4 className="body-medium text-[#222]">Missouri Address</h4>
                {missouri.map((tr) => (
                  <div key={tr} className="text-base font-light text-[#909090]">
                    <span>{tr}</span>
                  </div>
                ))}
              </div>
            </div>
            <Separator />
          </div>
          <div className="mmd:p-[55px] rounded-[34px] bg-[#E5F8FF] p-[20px]">
            <ContactForm />
          </div>
        </div>
      </MaxWidthContainer>
      <Newsletter />
    </main>
  );
};

export default ContactPage;
