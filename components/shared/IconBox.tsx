"use client";
import { motion } from "framer-motion";
import Image from "next/image";

import { delayedFadeInUp, fadeInUp } from "@/lib/animations/variants";
import { cn } from "@/lib/utils";

interface BoxIconProps {
  icon: string;
  title: string;
  desc?: string;
  payment?: string;
  serviceTitle?: boolean;
  titleClass?: string;
  descClass?: string;
}
const BoxIcon = ({
  icon,
  title,
  desc,
  payment,
  serviceTitle,
  titleClass,
  descClass,
}: BoxIconProps) => {
  return (
    <div className="flex flex-col gap-[22.5px]">
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-[10px]"
      >
        <Image
          src={icon}
          alt="BoxIcon Image"
          width={44}
          height={44}
          className="size-[34px] object-contain"
        />
        <h5
          className={`${serviceTitle ? "body-normal" : "h5-semibold"} ${titleClass}`}
        >
          {title}
        </h5>
      </motion.div>
      <div className="flex items-start">
        <motion.p
          variants={delayedFadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className={cn("body-normal", descClass)}
        >
          {desc} <i>{payment}</i>
        </motion.p>
      </div>
    </div>
  );
};

export default BoxIcon;
