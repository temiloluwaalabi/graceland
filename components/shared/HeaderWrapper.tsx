"use client";
import { motion } from "framer-motion";

import { delayedFadeInUp, fadeInUp } from "@/lib/animations/variants";
interface HeadingProps {
  title: string;
  description: string;
}
const HeaderWrapper = ({ title, description }: HeadingProps) => {
  return (
    <section className="bg-opacity-[0.69] backdrop-blur-four z-0 flex h-[450px] w-full flex-shrink-0 items-center justify-center bg-gradient-to-b from-black to-white pt-[30px] md:h-[500px] lg:h-[650px]">
      <div className="mt-3 flex flex-col items-center justify-center gap-[15px] text-white md:mt-10 md:gap-[20px]">
        <motion.h1
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="h1-bold text-center"
        >
          {title}
        </motion.h1>
        <motion.p
          variants={delayedFadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="body-normal xxs:max-w-[80%] sx:max-w-[250px] text-center sm:max-w-[300px] md:max-w-[400px] lg:max-w-[683px]"
        >
          {description}
        </motion.p>
      </div>
    </section>
  );
};

export default HeaderWrapper;
