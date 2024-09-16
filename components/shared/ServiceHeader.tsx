"use client";
import { fadeInUp } from "@/lib/animations/variants";
import Container from "./Container";
import { motion } from "framer-motion";
import CustomButton from "./CustomButton";
import { MailCheckIcon, PhoneCallIcon } from "lucide-react";
import { cn } from "@/lib/utils";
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
          "h-full sm:h-[380px] mmd:h-[507px] rounded-[56px] flex flex-col gap-4 items-center justify-center px-[15px] py-[20px] relative",
          minExtraClass
        )}
        style={divStyle}
      >
        <div className="w-full h-full  absolute top-0 left-0 bg-gradient-to-r from-[rgba(0,0,0,0.60)] rounded-[56px] to-[rgba(0,0,0,0.41)]" />
        <motion.h1
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="h1-bold text-center text-white z-10"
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
            className="base-medium text-center text-white z-10 max-w-prose"
          >
            {desc}
          </motion.p>
        )}
        {btn && (
          <CustomButton
            title="Book an Appointment"
            btnLink="contact"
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
