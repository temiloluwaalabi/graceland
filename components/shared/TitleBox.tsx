"use client";
import { fadeInUp } from "@/lib/animations/variants";
import { motion } from "framer-motion";
interface TitleBoxProps {
  title: string;
  desc: string;
  alignment: string;
  titleClass?: string;
  descClass?: string;
}
const TitleBox = ({
  title,
  desc,
  alignment,
  titleClass,
  descClass,
}: TitleBoxProps) => {
  return (
    <div className={`${alignment}`}>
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
        className={`${descClass} body-medium`}
      >
        {desc}
      </motion.p>
    </div>
  );
};

export default TitleBox;
