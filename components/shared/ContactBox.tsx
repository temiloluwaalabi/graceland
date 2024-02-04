"use client";
import { delayedFadeInUp, fadeIn, fadeInUp } from "@/lib/animations/variants";
import { motion } from "framer-motion";
interface ContactBoxProps {
  title: string;
  content: string[];
}
const ContactBox = ({ title, content }: ContactBoxProps) => {
  return (
    <motion.div
      variants={delayedFadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="flex flex-col gap-8"
    >
      <h3 className="h3-bold text-primary-500">{title}</h3>
      {content.map((item, i) => (
        <p
          className="body-normal max-w-[371px] text-black"
          key={`${item} - ${i}`}
        >
          {item}
        </p>
      ))}
    </motion.div>
  );
};

export default ContactBox;
