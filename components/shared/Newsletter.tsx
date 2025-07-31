"use client";
import { PhoneCallIcon } from "lucide-react";
import CustomButton from "./CustomButton";
import TitleBox from "./TitleBox";
import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations/variants";
import MaxWidthContainer from "../layout/max-width-container";
const Newsletter = () => {
  return (
    <MaxWidthContainer className="">
      <div className="relative mb-6 flex h-[633px] flex-col items-center justify-center gap-10 rounded-[50px] bg-black/45 text-white max-lg:!h-[400px] lg:!h-[447px]">
        <div className="absolute top-0 left-0 z-10 h-full w-full rounded-[50px] bg-black/45" />
        <div className="absolute bottom-0 left-0 z-0 flex h-[600px] w-full items-center justify-end overflow-hidden rounded-[50px] mix-blend-hard-light lg:h-full">
          <Image
            fill
            src="https://res.cloudinary.com/davidleo/image/upload/v1753561038/graceland/desktop-landing_qu0hrc.png"
            priority
            alt="hero image"
            quality={100}
            className="h-auto w-auto object-cover"
          />
        </div>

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
            btnLink="/contact"
            btnClass=" bg-primary-500 text-white cursor-pointer"
          />
        </motion.div>
      </div>
    </MaxWidthContainer>
  );
};

export default Newsletter;
