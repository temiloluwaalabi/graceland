"use client";
import { motion } from "framer-motion";
import { MailCheckIcon } from "lucide-react";

import { fadeInUp } from "@/lib/animations/variants";
import { cn } from "@/lib/utils";

import Container from "./Container";
import CustomButton from "./CustomButton";

interface ServiceHeaderProps {
  title: string;
  backgroundImage: string;
  desc?: string;
  btn?: boolean;
  extraClass?: string;
  minExtraClass?: string;
}

const ServiceHeader = ({
  title,
  backgroundImage,
  desc,
  btn,
  extraClass,
  minExtraClass,
}: ServiceHeaderProps) => {
  const divStyle = {
    backgroundImage: `url(${backgroundImage})`,
    backgroundColor: "rgba(211, 211, 211, 0.5)", // Light gray with 50% opacity
    backgroundPosition: "center",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
  };
  return (
    <Container extraClass={cn("", extraClass)}>
      <div
        className={cn(
          "mmd:h-[507px] relative flex h-full flex-col items-center justify-center gap-4 rounded-[56px] px-[15px] py-[20px] sm:h-[380px]",
          minExtraClass
        )}
        style={divStyle}
      >
        <div className="absolute top-0 left-0 h-full w-full rounded-[56px] bg-gradient-to-r from-[rgba(0,0,0,0.60)] to-[rgba(0,0,0,0.41)]" />
        <motion.h1
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="h1-bold z-10 text-center text-white"
        >
          {title}
        </motion.h1>
        {desc && (
          <motion.p
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="base-medium z-10 max-w-prose text-center text-white"
          >
            {desc}
          </motion.p>
        )}
        {btn && (
          <CustomButton
            title="Book an Appointment"
            btnLink="/book-an-appointment"
            btnClass="bg-primary-500 text-white mt-4"
            icon={MailCheckIcon}
            showIcon
          />
        )}
      </div>
    </Container>
  );
};

export default ServiceHeader;
