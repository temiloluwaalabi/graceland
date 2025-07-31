"use client";
import { motion } from "framer-motion";
import { PhoneCallIcon } from "lucide-react";
import Image from "next/image";

import { fadeInUp } from "@/lib/animations/variants";

import CustomButton from "./CustomButton";
import TitleBox from "./TitleBox";
import MaxWidthContainer from "../layout/max-width-container";
const Newsletter = () => {
  return (
    <MaxWidthContainer
      className="!mb-0 !px-[0px] py-0 !pb-0 md:!px-[30px] md:py-[25px] lg:!px-[40px] lg:!py-[60px] 2xl:!px-[85px] 2xl:!py-[77px]"
      innerClass="!px-[0px] mmd:!px-[10px] !pb-0 !mb-0"
    >
      <div className="relative flex !h-[330px] flex-col items-center justify-center gap-10 rounded-none bg-black/45 px-10 text-white md:rounded-[50px] lg:!h-[447px]">
        <div className="absolute top-0 left-0 z-10 h-full w-full rounded-none bg-black/45 md:rounded-[50px]" />
        <div className="absolute top-0 left-0 z-0 flex h-full w-full items-center justify-end overflow-hidden rounded-none md:rounded-[50px]">
          <Image
            fill
            src="https://res.cloudinary.com/davidleo/image/upload/v1753561038/graceland/desktop-landing_qu0hrc.png"
            priority
            alt="hero image"
            quality={100}
            className="size-full object-cover object-top"
          />
        </div>

        <div className="relative z-20 flex flex-col items-center justify-center gap-6 text-white">
          <TitleBox
            title="Book an Appointment"
            desc="Ready to take the first step towards improved mental
          well-being? We're here to help you on your journey."
            descClass="body-medium max-w-[535px] max-lg:w-full text-center"
            titleClass="h2-semibold text-center"
            alignment="flex flex-col items-center justify-center gap-[20px] z-40"
          />
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.6, delay: 0.6 }}
            className="z-40"
          >
            <CustomButton
              icon={PhoneCallIcon}
              title="Book an Appointment"
              btnLink="/book-an-appointment"
              btnClass=" bg-primary-500 text-white cursor-pointer"
            />
          </motion.div>
        </div>
      </div>
    </MaxWidthContainer>
  );
};

export default Newsletter;
