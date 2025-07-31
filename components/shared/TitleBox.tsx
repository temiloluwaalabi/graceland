"use client";
import { motion } from "framer-motion";
import Link from "next/link";

import { fadeIn, fadeInUp } from "@/lib/animations/variants";
interface TitleBoxProps {
  title: string;
  desc: string;
  alignment: string;
  titleClass?: string;
  btn?: boolean;
  descClass?: string;
}
const TitleBox = ({
  title,
  desc,
  alignment,
  titleClass,
  btn,
  descClass,
}: TitleBoxProps) => {
  return (
    <div className={`${alignment}`}>
      <div className="flex flex-col items-start gap-4">
        <motion.h3
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={`${titleClass} z-10`}
        >
          {title}
        </motion.h3>
        <motion.p
          variants={fadeInUp}
          initial="hidden"
          viewport={{ once: true }}
          whileInView="visible"
          transition={{ duration: 0.6, delay: 0.3 }}
          className={`${descClass} body-normal`}
        >
          {desc}
        </motion.p>
      </div>

      {btn && (
        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="body-medium bg-primary-500 mt-4 flex items-center justify-center gap-[18px] rounded-[200px] px-[36px] py-[10px] text-white md:py-[12px]"
        >
          <Link href="/services">Read More</Link>
        </motion.div>
      )}
    </div>
  );
};

export default TitleBox;
