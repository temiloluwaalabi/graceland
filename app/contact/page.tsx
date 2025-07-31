"use client";
import ContactForm from "@/components/forms/Contact";
import MaxWidthContainer from "@/components/layout/max-width-container";
import Navbar from "@/components/shared/navbar/Navbar";
import { Separator } from "@/components/ui/separator";
import { delayedFadeInUp, fadeInUp } from "@/lib/animations/variants";
import { motion } from "framer-motion";
import { Mail, Map, Phone, Printer } from "lucide-react";
import Image from "next/image";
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
      <section className="mx-10">
        <section className="relative flex h-[480px] w-full flex-col items-center justify-center overflow-hidden rounded-[40px] bg-black/45 py-[150px] pr-[53px] pl-[129px]">
          <div className="absolute top-0 left-0 z-10 h-full w-full bg-black/45" />
          <div className="absolute bottom-0 left-0 z-0 flex h-[600px] w-full items-center justify-end overflow-hidden mix-blend-hard-light lg:h-full">
            <Image
              fill
              src="https://res.cloudinary.com/davidleo/image/upload/v1753771560/graceland/947e96ceefa1fbdcbb1dff8a282a716f4bd0f70b_ys6b4t.png"
              priority
              alt="hero image"
              quality={100}
              className="h-auto w-auto object-cover object-top"
            />
          </div>
          <div className="z-30 mt-3 flex w-full items-center justify-between gap-[15px] text-white md:mt-10 md:gap-[20px]">
            <motion.h1
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="h1-bold text-center"
            >
              Contact Us
            </motion.h1>
            <motion.p
              variants={delayedFadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="body-normal max-w-[535px] text-left"
            >
              Your bridge to compassionate mental health care
            </motion.p>
          </div>
        </section>
      </section>

      <MaxWidthContainer>
        <div className="mx-10 !mt-10 grid grid-cols-2 items-start justify-between gap-10">
          <div className="space-y-6">
            <h2 className="h3-bold max-w-[533px] text-[#222]">
              We'd Love to Hear From You
            </h2>
            <div className="flex items-start gap-2">
              <div className="bg-primary-500 flex size-[45px] items-center justify-center rounded-full">
                <Phone className="text-white" />
              </div>
              <div>
                <h4 className="body-medium text-[#222]">Phone Number</h4>
                <div className="text-base font-light text-[#909090]">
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
                  <div className="text-base font-light text-[#909090]">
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
                  <div className="text-base font-light text-[#909090]">
                    <span>{tr}</span>
                  </div>
                ))}
              </div>
            </div>
            <Separator />
          </div>
          <div className="rounded-[34px] bg-[#E5F8FF] p-[55px]">
            <ContactForm />
          </div>
        </div>
      </MaxWidthContainer>
    </main>
  );
};

export default ContactPage;
