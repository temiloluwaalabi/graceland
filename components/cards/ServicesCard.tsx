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
    <section className="padding mt-zero mb-zero">
      <div
        style={{
          background: `${backgd}`,
        }}
        className={` rounded-[60px] p-[30px] lg:p-[60px] flex flex-col-reverse items-center justify-between lg:flex-row w-full gap-y-[20px]`}
      >
        <div className="flex w-full lg:w-[50%] flex-col gap-[20px] xl:pr-10 lg:pr-20">
          <motion.h3
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="h3-bold text-white"
          >
            {title}
          </motion.h3>
          <motion.p
            variants={delayedFadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-sm lg:text-base font-normal text-white mb-[10px]"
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
        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative w-full lg:w-[645px] h-[254px] sm:h-[400px] lg:h-[655px]"
        >
          <Image
            src={image}
            alt={`${title} image`}
            fill
            className="rounded-[20px] w-full h-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesCard;
