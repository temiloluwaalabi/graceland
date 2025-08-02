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
  desc2?: string;
  btn?: boolean;
  showDescD?: boolean;
  extraClass?: string;
  minExtraClass?: string;
  layoverClass?: string;
  titleClass?: string;
}

const SSServiceHeader = ({
  title,
  backgroundImage,
  desc,
  btn,
  desc2,
  extraClass,
  minExtraClass,
  layoverClass,
  showDescD,
  titleClass,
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
          "mmd:h-[507px] mmd:px-[84px] relative flex h-[450px] items-center justify-between gap-4 rounded-[56px] px-6 py-[20px] sm:h-[450px]",
          minExtraClass
        )}
        style={divStyle}
      >
        <div
          className={cn(
            "absolute top-0 left-0 h-full w-full rounded-[56px] bg-gradient-to-r from-[rgba(0,0,0,0.60)] to-[rgba(0,0,0,0.41)]",
            layoverClass
          )}
        />
        <div className="relative z-20 flex flex-col items-start">
          <motion.h1
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={cn("h1-semibold z-10 text-left text-white", titleClass)}
          >
            {title}
          </motion.h1>
          {showDescD && (
            <motion.p
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className="body-normal z-10 mt-4 max-w-prose text-left text-white"
            >
              {desc}
            </motion.p>
          )}
          {!showDescD && (
            <div className="mmd:hidden space-y-4">
              {desc && (
                <motion.p
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.9 }}
                  className="!body-normal z-10 max-w-prose text-left text-white"
                >
                  {desc}
                </motion.p>
              )}
              {desc2 && (
                <motion.p
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.9 }}
                  className="!body-normal z-10 max-w-prose text-left text-white"
                >
                  {desc2}
                </motion.p>
              )}
            </div>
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
        {!showDescD && (
          <div className="mmd:flex hidden flex-col space-y-4">
            {desc && (
              <motion.p
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.9 }}
                className="body-normal z-10 max-w-prose text-left text-white"
              >
                {desc}
              </motion.p>
            )}
            {desc2 && (
              <motion.p
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.9 }}
                className="body-normal z-10 max-w-prose text-left text-white"
              >
                {desc2}
              </motion.p>
            )}
          </div>
        )}
      </div>
    </Container>
  );
};

export default SSServiceHeader;
