"use client";
import PartnerImage from "@/components/shared/PartnerImage";
import { Partners } from "@/constants";
import { fadeIn, fadeInUp } from "@/lib/animations/variants";
import { motion } from "framer-motion";
interface PartnersComponentProps {
  title: string;
  partners: string[];
}

const PartnersComponent = ({ title, partners }: PartnersComponentProps) => {
  return (
    <section className="px-[20px] py-[30px] sm:px-[64px] sm:py-[10px] flex flex-col items-center justify-center gap-[50px]">
      <motion.h5
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="h5-semibold"
      >
        {title}
      </motion.h5>
      <motion.div
        variants={fadeIn}
        initial="hidden"
        whileInView="visible"
        transition={{ delay: 0.6 }}
        className="flex justify-between gap-[16px] flex-wrap w-full"
      >
        {partners.map((partner, index) => (
          <div key={index}>
            <PartnerImage image={partner} />
          </div>
        ))}
      </motion.div>
    </section>
  );
};

export default PartnersComponent;
