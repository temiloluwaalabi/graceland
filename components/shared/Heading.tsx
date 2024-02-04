"use client";
import { fadeInUp } from "@/lib/animations/variants";
import { motion } from "framer-motion";
interface HeadingProps {
  title: string;
  description: string;
}
const Heading = ({ title, description }: HeadingProps) => {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.6 }}
      className="flex flex-col justify-center items-center gap-[15px] md:gap-[26px] text-white mt-10"
    >
      <motion.h1
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.6, delay: 0.3 }}
        className="h1-bold text-center max-w-[100%] xl:max-w-[80%]"
      >
        {title}
      </motion.h1>
      <motion.p
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.6, delay: 0.6 }}
        className="body-normal text-center"
      >
        {description}
      </motion.p>
    </motion.div>
  );
};

export default Heading;
