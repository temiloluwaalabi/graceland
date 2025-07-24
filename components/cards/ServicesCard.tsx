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
        className={`flex w-full flex-col-reverse items-center justify-between gap-y-[20px] rounded-[60px] p-[30px] lg:flex-row lg:p-[60px]`}
      >
        <div className="flex w-full flex-col gap-[20px] lg:w-[50%] lg:pr-20 xl:pr-10">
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
            className="mb-[10px] text-sm font-normal text-white lg:text-base"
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
          className="relative h-[254px] w-full sm:h-[400px] lg:h-[655px] lg:w-[645px]"
        >
          <Image
            src={image}
            alt={`${title} image`}
            fill
            className="h-full w-full rounded-[20px] object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesCard;
