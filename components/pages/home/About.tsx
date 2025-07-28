"use client";
import TextBox from "@/components/shared/TextBox";
import Image from "next/image";
import { useRef } from "react";
import { motion } from "framer-motion";
import { slideInLeft, slideInRight } from "@/lib/animations/variants";
interface ScrollDownIconProps {
  nextSectionRef?: React.RefObject<HTMLDivElement | null>;
}

const About = ({ nextSectionRef }: ScrollDownIconProps) => {
  return (
    <section
      className="mmd:flex-row relative flex flex-col items-center gap-[52px] overflow-hidden px-[24px] py-[30px] sm:px-[64px] sm:py-[80px]"
      ref={nextSectionRef}
    >
      <div className="w-full">
        <motion.div
          variants={slideInLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative h-[597px] w-full"
        >
          <Image
            fill
            src="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761659/Graceland%20Psychiatry%20web%20design/Union_y7eunf.png"
            className="object-contain"
            alt="image"
          />
        </motion.div>
      </div>
      <motion.div
        variants={slideInRight}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative w-full"
      >
        <TextBox
          textTitle="Experience Mental health care at its
              best."
          titleClass="mr-8 mmd:mr-8 xl:mr-28 h2-semibold text-primary-500 max-w-[450px] capitalize"
          descClass="mr-8 mmd:mr-8 xl:mr-28 text-[22px] font-normal"
          textDesc={`The team here at GraceLand is led by a physician with specialized training in Psychiatry and Child and
              Adolescent Psychiatry.
              `}
          secondDesc="Our goal is to provide patient-centered care with 100%
              satisfaction. You can be confident that the best treatment
              options will be offered throughout your care."
          btnTitle="About Us"
          btnLink="/about"
        />
        {/* <Image
          width={578}
          height={578}
          src="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761536/Graceland%20Psychiatry%20web%20design/Ellipse_33_hionsa.png"
          className="xs:translate-x-[35%] mmd:translate-y-[-1%] absolute top-0 right-0 h-[578px] w-[578px] translate-x-[32%] translate-y-[-10%] object-contain md:translate-x-[48%] md:translate-y-[-10%] xl:translate-y-[-25%]"
          alt="Curved Bg"
        /> */}
      </motion.div>
    </section>
  );
};

export default About;
