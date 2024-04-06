"use client";
import { delayedFadeInUp, fadeInUp } from "@/lib/animations/variants";
import { motion } from "framer-motion";
interface HeadingProps {
  title: string;
  description: string;
}
const HeaderWrapper = ({ title, description }: HeadingProps) => {
  return (
    <section className="flex w-full items-center justify-center pt-[30px] h-[450px] md:h-[500px] lg:h-[650px] bg-gradient-to-b from-black to-white bg-opacity-[0.69]  backdrop-blur-four flex-shrink-0 z-0">
      <div className="flex flex-col justify-center items-center gap-[15px] md:gap-[20px] text-white mt-3 md:mt-10">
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
          className="body-normal text-center xxs:max-w-[80%] sx:max-w-[250px] sm:max-w-[300px] md:max-w-[400px] lg:max-w-[683px]"
        >
          {description}
        </motion.p>
      </div>
    </section>
  );
};

export default HeaderWrapper;
