"use client";
import { motion } from "framer-motion";

import { delayedFadeInUp } from "@/lib/animations/variants";
interface ContactBoxProps {
  title: string;
  link?: boolean;
  email?: boolean;
  tel?: boolean;
  content: string[];
}
const ContactBox = ({ title, content, link, tel }: ContactBoxProps) => {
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
          {link &&
            (tel ? (
              <a className="underline" href={`tel:${item}`}>
                {item}
              </a>
            ) : (
              <a className="underline" href={`mailto:${item}`}>
                {item}
              </a>
            ))}
          {!link && item}
        </p>
      ))}
    </motion.div>
  );
};

export default ContactBox;
