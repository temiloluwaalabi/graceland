"use client";
import { motion } from "framer-motion";
import Link from "next/link";

import { delayedFadeInUp, fadeInUp } from "@/lib/animations/variants";

interface FooterWidgetProps {
  title: string;
  links: {
    name: string;
    link?: string;
  }[];
}
const FooterWidget = ({ title, links }: FooterWidgetProps) => {
  return (
    <div className="flex flex-col gap-5 px-2">
      <motion.h4
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-primary-500 h6-semibold"
      >
        {title}
      </motion.h4>
      <motion.div
        variants={delayedFadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex flex-col gap-5"
      >
        {links.map((link) => (
          <Link
            target="_blank"
            className="link-medium cursor-pointer text-white hover:brightness-75"
            href={link.link ? link.link : "#"}
            key={link.name}
          >
            {link.name}
          </Link>
        ))}
      </motion.div>
    </div>
  );
};

export default FooterWidget;
