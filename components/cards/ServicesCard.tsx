"use client";
import { motion } from "framer-motion";
import { PhoneCallIcon } from "lucide-react";
import Image from "next/image";

import { delayedFadeInUp, fadeInUp } from "@/lib/animations/variants";
import { cn } from "@/lib/utils";

import CustomButton from "../shared/CustomButton";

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
  show,
  title,
  desc,
  otherClasses,
  serviceLink,
  image,
}: ServicesCardProps) => {
  return (
    <section className="mmd:h-[500px] relative flex h-[350px] w-full flex-col items-center justify-center overflow-hidden rounded-[40px] bg-black/80 px-4 py-[150px] 2xl:h-[688px]">
      <div className="bg-primary-500/40 absolute top-0 left-0 z-10 h-full w-full" />
      <div className="absolute bottom-0 left-0 z-0 flex h-full w-full items-center justify-end overflow-hidden">
        <Image
          fill
          src={image}
          priority
          alt="hero image"
          quality={100}
          className="h-auto w-auto object-cover object-center"
        />
      </div>
      <div className="z-30 flex w-full flex-col items-center justify-center gap-[20px] lg:w-[80%]">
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
          className="body-normal mb-[10px] !max-w-[900px] !text-center font-normal text-white"
        >
          {desc}
        </motion.p>
        {show && (
          <CustomButton
            title="Learn More"
            btnLink={serviceLink}
            icon={PhoneCallIcon}
            btnClass={cn(
              "!bg-primary-500 !text-white hover:!bg-primary-dark-blue",
              otherClasses
            )}
          />
        )}
      </div>
    </section>
  );
};

export default ServicesCard;
