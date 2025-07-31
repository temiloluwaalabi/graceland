"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import CustomButton from "../shared/CustomButton";
import { PhoneCallIcon } from "lucide-react";
import { delayedFadeInUp, fadeIn, fadeInUp } from "@/lib/animations/variants";

interface ServicesCardProps {
  show?: boolean;
  backgd: string;
  title: string;
  desc: string;
  otherClasses: string;
  serviceLink: string;
  image: string;
}
const ServicesCard = ({
  backgd,
  show,
  title,
  desc,
  otherClasses,
  serviceLink,
  image,
}: ServicesCardProps) => {
  return (
    <section className="relative flex h-[500px] w-full flex-col items-center justify-center overflow-hidden rounded-[40px] bg-black/80 py-[150px] pr-[53px] pl-[129px] 2xl:h-[688px]">
      <div className="bg-primary-500/40 absolute top-0 left-0 z-10 h-full w-full" />
      <div className="absolute bottom-0 left-0 z-0 flex h-[600px] w-full items-center justify-end overflow-hidden mix-blend-hard-light lg:h-full">
        <Image
          fill
          src={image}
          priority
          alt="hero image"
          quality={100}
          className="h-auto w-auto object-cover object-center"
        />
      </div>
      <div className="z-30 flex w-full flex-col items-center gap-[20px] lg:w-[50%] lg:pr-20 xl:pr-10">
        <motion.h3
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="h3-bold text-center text-white"
        >
          {title}
        </motion.h3>
        <motion.p
          variants={delayedFadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-[10px] !max-w-[703px] !text-center text-sm font-normal text-white lg:text-base"
        >
          {desc}
        </motion.p>
        {show && (
          <CustomButton
            title="Learn More"
            btnLink={serviceLink}
            icon={PhoneCallIcon}
            btnClass={otherClasses}
          />
        )}
      </div>
    </section>
  );
};

export default ServicesCard;
